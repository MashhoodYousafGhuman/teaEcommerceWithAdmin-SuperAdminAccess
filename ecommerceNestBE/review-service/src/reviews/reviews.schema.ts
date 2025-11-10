import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Review {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ required: true }) // product id as string; adjust to ObjectId if you have a products collection
  productId: string;

  @Prop({ min: 1, max: 5, required: true })
  rating: number;

  @Prop({ trim: true })
  comment?: string;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Reply' }], default: [] })
  replies: Types.ObjectId[];
}
export type ReviewDocument = HydratedDocument<Review>;
export const ReviewSchema = SchemaFactory.createForClass(Review);

@Schema({ timestamps: true })
export class Reply {
  @Prop({ type: Types.ObjectId, ref: 'Review', required: true })
  review: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ required: true, trim: true })
  comment: string;
}
export type ReplyDocument = HydratedDocument<Reply>;
export const ReplySchema = SchemaFactory.createForClass(Reply);
