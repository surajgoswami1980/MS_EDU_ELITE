import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';
@Entity('schools')
export class School {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	name: string;

	@Column({ unique: true, nullable: true })
	email: string;

	@Column({ default: true })
	status: boolean;

	@CreateDateColumn()
	created_at: Date;
}
