import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { decrypt } from '../helpers/crypto.helper';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SchoolSubscription } from 'src/modules/suscription/entity/school-suscription.entity';
import { ForbiddenException } from '@nestjs/common';

@Injectable()
export class SubscriptionMiddleware implements NestMiddleware {
	constructor(
		@InjectRepository(SchoolSubscription)
		private subscriptionRepo: Repository<SchoolSubscription>,
	) {}

	async use(req: any, res: Response, next: NextFunction) {
		const user = req.user;

		if (user.schoolId === 0) return next();

		const subscription = await this.subscriptionRepo.findOne({
			where: { school_id: user.schoolId, status: 'active' },
		});

		if (!subscription) throw new ForbiddenException('Subscription expired');

		if (new Date(subscription.end_date) < new Date()) throw new ForbiddenException('Subscription expired');

		next();
	}
}
