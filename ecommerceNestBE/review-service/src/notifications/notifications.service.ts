import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Notification,
  NotificationDocument,
  NotificationType,
} from './notifications.schema';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(Notification.name)
    private notifModel: Model<NotificationDocument>,
  ) {}

  async notifyMany(
    userIds: string[],
    type: NotificationType,
    meta: Record<string, any>,
    message?: string,
  ) {
    const docs = userIds.map((id) => ({
      user: new Types.ObjectId(id),
      type,
      meta,
      message,
    }));
    if (docs.length) await this.notifModel.insertMany(docs);
  }

  async notifyOne(
    userId: string,
    type: NotificationType,
    meta: Record<string, any>,
    message?: string,
  ) {
    await this.notifModel.create({
      user: new Types.ObjectId(userId),
      type,
      meta,
      message,
    });
  }

  // async listForUser(userId: string) {
  //   return this.notifModel
  //     .find({ user: new Types.ObjectId(userId) })
  //     .sort({ createdAt: -1 })
  //     .lean();
  // }

  // In notifications.service.ts
async listForUser(userId: string, page = 1, limit = 10) {
  const skip = (page - 1) * limit;
  return this.notifModel
    .find({ user: new Types.ObjectId(userId) })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .lean();
}
  
  
  async markRead(userId: string, notificationId: string) {
    const n = await this.notifModel.findById(notificationId);
    if (!n) return;
    if (n.user.toString() !== userId) throw new ForbiddenException();
    n.read = true;
    await n.save();
    return n;
  }

  async unreadCount(userId: string) {
    return this.notifModel.countDocuments({
      user: new Types.ObjectId(userId),
      read: false,
    });
  }
}
