import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import databaseConfig from './config/database.config';
import { AuthModule } from './modules/auth/auth.module';
import { CourseModule } from './modules/course/course.module';
import { HomeModule } from './modules/home/home.module';
import { DecryptMiddleware } from './common/middlewares/decrypt.middleware';
import { AppController } from './app.controller';
import { CoreModule } from './core/core.module';
import { CommonModule } from './core/common.module';
import { VersionGuard } from './common/guards/version.guard';

// import { Notification } from './modules/home/schemas/notification.schema';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => databaseConfig(),
    }),
    CoreModule, // Shared global providers (JWT, Passport, Redis)
    CommonModule,
    AuthModule,
    CourseModule,
    HomeModule,
    // Notification
  ],
  controllers: [AppController],
  providers: [VersionGuard],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(DecryptMiddleware).forRoutes('*');
  }
}
