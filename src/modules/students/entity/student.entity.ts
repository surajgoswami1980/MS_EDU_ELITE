import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('students')
export class Student {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	name: string;

	@Column()
	class_name: string;

	@Column()
	roll_number: string;

	@Column()
	parent_name: string;

	@Column()
	phone: string;

	@CreateDateColumn()
	created_at: Date;
}
