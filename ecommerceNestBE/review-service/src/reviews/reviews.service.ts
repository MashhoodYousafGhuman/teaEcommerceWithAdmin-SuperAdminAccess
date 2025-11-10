import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { UsersService } from '../users/users.service';
import { NotificationsService } from '../notifications/notifications.service';
import {
  Review,
  ReviewDocument,
  Reply,
  ReplyDocument,
} from './reviews.schema';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReplyDto } from './dto/reply.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Review.name) private reviewModel: Model<ReviewDocument>,
    @InjectModel(Reply.name) private replyModel: Model<ReplyDocument>,
    private readonly usersService: UsersService,
    private readonly notifications: NotificationsService,
  ) {}

  async addReview(authorId: string, dto: CreateReviewDto) {
    const review = await this.reviewModel.create({
      user: new Types.ObjectId(authorId),
      productId: dto.productId,
      rating: dto.rating,
      comment: dto.comment,
    });

    // Notify all users (except author, optional)
    const allUserIds = await this.usersService.getAllUserIds();
    const targetIds = allUserIds.filter((id) => id !== authorId);

    await this.notifications.notifyMany(
      targetIds,
      'REVIEW_ADDED',
      {
        productId: dto.productId,
        reviewId: review._id.toString(),
        byUserId: authorId,
      },
      `New review added on product ${dto.productId}`,
    );

    return review;
  }

  async getProductReviews(productId: string) {
    return this.reviewModel
      .find({ productId })
      .populate('user', 'email name')
      .populate({
        path: 'replies',
        populate: { path: 'user', select: 'email name' },
      })
      .sort({ createdAt: -1 })
      .lean();
  }

  async replyToReview(reviewId: string, replierId: string, dto: ReplyDto) {
    const review = await this.reviewModel.findById(reviewId);
    if (!review) throw new NotFoundException('Review not found');

    const reply = await this.replyModel.create({
      review: review._id,
      user: new Types.ObjectId(replierId),
      comment: dto.comment,
    });

    review.replies.push(reply._id);
    await review.save();

    // Notify review author (if not replying to self)
    const reviewAuthorId = review.user.toString();
    if (reviewAuthorId !== replierId) {
      await this.notifications.notifyOne(
        reviewAuthorId,
        'REVIEW_REPLIED',
        {
          reviewId: review._id.toString(),
          replyId: reply._id.toString(),
          productId: review.productId,
          byUserId: replierId,
        },
        `Your review got a reply`,
      );
    }

    return reply;
  }
}
