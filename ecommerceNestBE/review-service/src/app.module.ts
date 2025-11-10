import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ReviewsModule } from './reviews/reviews.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],

      useFactory: (cfg: ConfigService) => ({
        uri: ConfigService.get<string>('MONGO_URI'),
        connectionFactory: (connection) => {
          console.log('MongoDB connected:', connection.name);
          return connection;
        },
      }),
    }),
    
    AuthModule,
    UsersModule,  
    ReviewsModule,
    NotificationsModule,
  ],
})
export class AppModule {}
