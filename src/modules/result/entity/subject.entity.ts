// results/entity/subject.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('subjects')
export class Subject {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	name: string;

	@Column({ default: 100 })
	max_marks: number;
}
