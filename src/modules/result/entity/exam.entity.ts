// results/entity/exam.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('exams')
export class Exam {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	name: string;

	@Column()
	class_name: string;

	@Column({ default: false })
	is_published: boolean;
}
