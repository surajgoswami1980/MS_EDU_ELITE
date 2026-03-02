// subscriptions/entity/school-subscription.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('school_subscriptions')
export class SchoolSubscription {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	plan_id: number;

	@Column({ type: 'timestamp' })
	start_date: Date;

	@Column({ type: 'timestamp' })
	end_date: Date;

	@Column({
		type: 'enum',
		enum: ['active', 'expired', 'cancelled', 'trial'],
		default: 'active',
	})
	status: 'active' | 'expired' | 'cancelled' | 'trial';

	@Column({ default: false })
	auto_renew: boolean;

	@Column({ nullable: true })
	payment_reference: string;

	@CreateDateColumn()
	created_at: Date;

	@UpdateDateColumn()
	updated_at: Date;
}
