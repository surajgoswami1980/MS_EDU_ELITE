import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HomeController } from './home.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';

import { HomeService } from './home.service';
import { CouponService } from './coupon.service';
import { PaymentService } from './payment.service';
import { BannerMaster } from './entities/banner.entity';
import { BackendUsers } from "./entities/backend_users.entity";
import { CourseMaster } from '../course/entities/course.entity'
import { Reviews } from './entities/review.entity';
import { ApplicationDetails } from "../auth/entities/application_details.entity";
import { Notification, NotificationSchema } from './schemas/notification.schema';
import { NotificationRelation, NotificationRelationSchema } from './schemas/notification-relation.schema';
import { AppHomeLayouts } from "./entities/app_home_layouts.entity";
import { CourseCouponRelations } from "./entities/course_coupon_relations.entity";



@Module({
  imports: [
    TypeOrmModule.forFeature([BannerMaster,BackendUsers,CourseMaster,Reviews,ApplicationDetails,AppHomeLayouts,CourseCouponRelations])
    // MongooseModule.forRootAsync({
    //   useFactory: (configService: ConfigService) => ({
    //     uri: configService.get<string>('MONGO_URI'),
    //     connectionName: 'HomeMongo',
    //   }),
    //   inject: [ConfigService],
    // }),
    // MongooseModule.forFeature([
    //   { name: Notification.name, schema: NotificationSchema },
    //   { name: NotificationRelation.name, schema: NotificationRelationSchema },
    // ]),
  ],
  providers: [HomeService,CouponService,PaymentService],
  controllers: [HomeController],
})
export class HomeModule {}
