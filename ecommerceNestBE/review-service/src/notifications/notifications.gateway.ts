import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: true })
export class NotificationsGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;

  private usersMap: Map<string, string> = new Map(); // userId -> socketId

  afterInit(server: Server) {
    console.log('Notifications Gateway Initialized');
  }

  handleConnection(client: Socket) {
    console.log('Client connected:', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('Client disconnected:', client.id);
    // remove user from map
    for (const [userId, socketId] of this.usersMap.entries()) {
      if (socketId === client.id) {
        this.usersMap.delete(userId);
        break;
      }
    }
  }

  // User joins with their userId
  @SubscribeMessage('join')
  handleJoin(@MessageBody() userId: string, @ConnectedSocket() client: Socket) {
    this.usersMap.set(userId, client.id);
    console.log(`User ${userId} joined socket`);
  }

  notifyUser(userId: string, notification: any) {
    const socketId = this.usersMap.get(userId);
    if (socketId) {
      this.server.to(socketId).emit('new-notification', notification);
    }
  }
}
