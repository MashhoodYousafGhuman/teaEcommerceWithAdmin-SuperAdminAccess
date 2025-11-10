import { Controller, Get, Patch, Param, UseGuards, Req } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly notifications: NotificationsService) {}

  @Get('me')
  listMine(@Req() req) {
    return this.notifications.listForUser(req.user.userId);
  }

  @Get('unread-count')
  unread(@Req() req) {
    return this.notifications.unreadCount(req.user.userId);
  }

  @Patch(':id/read')
  markRead(@Req() req, @Param('id') id: string) {
    return this.notifications.markRead(req.user.userId, id);
  }
}
