// results/entity/result-marks.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('result_marks')
export class ResultMarks {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	result_id: number;

	@Column()
	subject_id: number;

	@Column()
	marks_obtained: number;
}
