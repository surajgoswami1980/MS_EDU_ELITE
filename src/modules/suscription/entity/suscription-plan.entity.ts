// subscriptions/entity/subscription-plan.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('subscription_plans')
export class SubscriptionPlan {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	name: string; // Basic, Premium, Enterprise

	@Column('decimal', { precision: 10, scale: 2 })
	price: number;

	@Column()
	duration_days: number; // 30, 365 etc

	// Feature Limits
	@Column({ default: 100 })
	max_students: number;

	@Column({ default: 20 })
	max_teachers: number;

	@Column({ default: 5 })
	max_admins: number;

	@Column({ default: true })
	allow_results: boolean;

	@Column({ default: true })
	allow_attendance: boolean;

	@Column({ default: true })
	allow_fees: boolean;

	@Column({ default: false })
	allow_api_access: boolean;

	@Column({ default: true })
	is_active: boolean;

	@CreateDateColumn()
	created_at: Date;

	@UpdateDateColumn()
	updated_at: Date;
}
