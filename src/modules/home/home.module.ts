import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HomeController } from './home.controller';

import { HomeService } from './home.service';
import { BackendUsers } from './entities/backend_users.entity';
import { ApplicationDetails } from '../auth/entities/application_details.entity';

@Module({
	imports: [
		TypeOrmModule.forFeature([BackendUsers, ApplicationDetails]),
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
	providers: [HomeService],
	controllers: [HomeController],
})
export class HomeModule {}
