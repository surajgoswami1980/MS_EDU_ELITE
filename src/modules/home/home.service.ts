import { Injectable, Inject } from '@nestjs/common';

import { BackendUsers } from './entities/backend_users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Repository } from 'typeorm';
import { ApplicationDetails } from '../auth/entities/application_details.entity';
import { Redis } from 'ioredis';
import { REDIS_CLIENT } from 'src/common/providers/redis.provider';

@Injectable()
export class HomeService {
	constructor(
		@InjectRepository(BackendUsers)
		private readonly backendUsersModel: Repository<BackendUsers>,
		@InjectRepository(ApplicationDetails)
		private readonly applicationDetailsModel: Repository<ApplicationDetails>,
		@Inject(REDIS_CLIENT)
		private readonly redis: Redis,
		// @InjectModel(Notification.name, 'HomeMongo')
		// private readonly notificationModel: Model<Notification>,

		// @InjectModel(NotificationRelation.name, 'HomeMongo')
		// private readonly notificationRelationModel: Model<NotificationRelation>
	) {}

	async content() {
		let cachedDataKey = `home_page_data_${STUDENT_ID}`;
		let cachedData = await this.redis.get(cachedDataKey);
		if (cachedData) {
			return { data: JSON.parse(cachedData), resKey: 'HOME.CACHED_PAGE_DATA' };
		}
		let layoutData: any[] = [];
		this.redis.set(cachedDataKey, JSON.stringify(layoutData), 'EX', 60); // Cache for 1 minute
		return { data: layoutData, resKey: 'HOME.PAGE_DATA' };
	}
	private async applicationDetails() {
		let data = await this.applicationDetailsModel.findOne({
			select: ['social_links'],
			where: [{ student_id: STUDENT_ID }],
		});
		return data?.social_links || null;
	}

	//     async getUserNotifications(userId: number) {
	//     const relations = await this.notificationRelationModel.find({ userId }).lean();
	//     const ids = relations.map((r) => r.notification_id);

	//     const notifications = await this.notificationModel
	//       .find({ _id: { $in: ids } })
	//       .sort({ createdAt: -1 })
	//       .lean();

	//     return notifications.map((n) => ({
	//       ...n,
	//       read_status: relations.find((r) => r.notification_id === n._id.toString())?.read_status || false,
	//     }));
	//   }
}
