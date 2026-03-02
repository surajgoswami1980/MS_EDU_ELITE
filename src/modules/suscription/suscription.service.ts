import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubscriptionPlan } from './entity/suscription-plan.entity';
import { SchoolSubscription } from './entity/school-suscription.entity';

@Injectable()
export class SubscriptionService {
	constructor(
		@InjectRepository(SubscriptionPlan)
		private planRepo: Repository<SubscriptionPlan>,

		@InjectRepository(SchoolSubscription)
		private schoolSubRepo: Repository<SchoolSubscription>,
	) {}

	async createPlan(dto) {
		return this.planRepo.save(dto);
	}

	async assignPlan(dto) {
		const plan = await this.planRepo.findOne({
			where: { id: dto.plan_id },
		});

		if (!plan) throw new NotFoundException();

		const start = new Date();
		const end = new Date();
		end.setDate(end.getDate() + plan.duration_days);

		return this.schoolSubRepo.save({
			school_id: dto.school_id,
			plan_id: dto.plan_id,
			start_date: start,
			end_date: end,
			status: 'active',
		});
	}

	async getActiveSubscription(schoolId: number) {
		return this.schoolSubRepo.findOne({
			where: { school_id: schoolId, status: 'active' },
		});
	}
	async updatePlan(id: number, dto) {
		await this.planRepo.update(id, dto);
		return { message: 'Plan updated' };
	}

	async deletePlan(id: number) {
		await this.planRepo.delete(id);
		return { message: 'Plan deleted' };
	}

	async getAllPlans() {
		return this.planRepo.find();
	}

	async getSchoolSubscription(schoolId: number) {
		return this.schoolSubRepo.findOne({
			where: { school_id: schoolId },
		});
	}

	async cancelSubscription(schoolId: number) {
		await this.schoolSubRepo.update({ school_id: schoolId, status: 'active' }, { status: 'cancelled' });

		return { message: 'Subscription cancelled' };
	}

	async renewSubscription(schoolId: number) {
		const subscription = await this.schoolSubRepo.findOne({
			where: { school_id: schoolId },
		});

		if (!subscription) throw new NotFoundException();

		const plan = await this.planRepo.findOne({
			where: { id: subscription.plan_id },
		});

		if (!plan) throw new NotFoundException();

		const newEnd = new Date();
		newEnd.setDate(newEnd.getDate() + plan.duration_days);

		subscription.start_date = new Date();
		subscription.end_date = newEnd;
		subscription.status = 'active';

		return this.schoolSubRepo.save(subscription);
	}
}
