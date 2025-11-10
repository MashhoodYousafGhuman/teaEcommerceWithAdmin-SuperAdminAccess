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
        uri: 'mongodb+srv://mashhood:ecommereTeaProject@ecommereteacluster.idfk6bn.mongodb.net/test?retryWrites=true&w=majority&appName=ecommereTeaCluster',
        connectionFactory: (connection) => {
          console.log('✅ MongoDB connected:', connection.name);
          return connection;
        },
      }),
    }),
    AuthModule,
    UsersModule, // read-only access to users
    ReviewsModule,
    NotificationsModule,
  ],
})
export class AppModule {}
