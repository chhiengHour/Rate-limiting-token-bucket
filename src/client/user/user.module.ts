import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserSeedService } from '../seeds/user.seed.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { BaseModule } from 'src/base/base.module';
import { RedisModule } from 'src/redis/redis.module';
import { ToktenBucketService } from 'src/base/token.bucket.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET'),
      })
    }),
    BaseModule,
    RedisModule
  ],
  controllers: [UserController],
  providers: [UserService, UserSeedService, ToktenBucketService],
  exports: [UserService],
})
export class UserModule { }
