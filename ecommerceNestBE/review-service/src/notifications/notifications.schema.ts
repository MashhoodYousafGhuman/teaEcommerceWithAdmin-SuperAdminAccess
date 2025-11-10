import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type NotificationType = 'REVIEW_ADDED' | 'REVIEW_REPLIED';

@Schema({ timestamps: true })
export class Notification {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ required: true })
  type: NotificationType;

  @Prop({ default: false })
  read: boolean;

  @Prop({ type: Object })
  meta?: Record<string, any>;

  @Prop()
  message?: string;
}

export type NotificationDocument = HydratedDocument<Notification>;
export const NotificationSchema = SchemaFactory.createForClass(Notification);
