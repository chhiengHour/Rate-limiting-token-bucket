import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './client/user/user.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestContextMiddleware } from './base/request.context.middleware';
import { BaseModule } from './base/base.module';
import { EntityBaseSubscriber } from './base/entity.base.subscriber';
import { LoggerMiddleware } from './base/logger.middleware';
import { RedisModule } from './redis/redis.module';
import { ToktenBucketService } from './base/token.bucket.service';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        database: configService.get('DB_NAME'),
        password: configService.get('DB_PASSWORD'),
        host: configService.get('DB_HOST'),
        username: configService.get('DB_USERNAME'),
        port: configService.get('DB_PORT'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    UserModule,
    BaseModule,
    RedisModule
  ],
  controllers: [AppController],
  providers: [AppService, EntityBaseSubscriber],
})

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestContextMiddleware, LoggerMiddleware).forRoutes('*');
  }
}
