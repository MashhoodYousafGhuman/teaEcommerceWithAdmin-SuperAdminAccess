import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { ReplyDto } from './dto/reply.dto';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviews: ReviewsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  add(@Req() req, @Body() dto: CreateReviewDto) {
    return this.reviews.addReview(req.user.userId, dto);
  }

  @Get('product/:productId')
  list(@Param('productId') productId: string) {
    return this.reviews.getProductReviews(productId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':reviewId/replies')
  reply(
    @Req() req,
    @Param('reviewId') reviewId: string,
    @Body() dto: ReplyDto,
  ) {
    return this.reviews.replyToReview(reviewId, req.user.userId, dto);
  }
}
