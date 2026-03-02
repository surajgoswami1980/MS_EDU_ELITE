// results/entity/result.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('results')
export class Result {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	student_id: number;

	@Column()
	exam_id: number;

	@Column({ default: 0 })
	total_marks: number;

	@Column({ default: 0 })
	percentage: number;

	@Column({ default: false })
	is_published: boolean;
}
