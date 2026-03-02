import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('fees')
export class Fee {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	student_id: number;

	@Column('decimal', { precision: 10, scale: 2 })
	amount: number;

	@Column({ default: 'pending' })
	status: 'pending' | 'paid';

	@Column({ nullable: true })
	receipt_no: string;

	@Column({ type: 'timestamp', nullable: true })
	payment_date: Date;

	@Column({ nullable: true })
	paid_by: number; // user id

	@CreateDateColumn()
	created_at: Date;

	@UpdateDateColumn()
	updated_at: Date;
}
