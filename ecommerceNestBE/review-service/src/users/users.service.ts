import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './users.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async getAllUserIds(): Promise<string[]> {
    const users = await this.userModel.find({}, { _id: 1 }).lean();
    return users.map((u) => u._id.toString());
  }
}
