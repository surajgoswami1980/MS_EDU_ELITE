// attendance/entity/student-attendance.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('student_attendance')
export class StudentAttendance {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	student_id: number;

	@Column()
	date: string; // YYYY-MM-DD

	@Column()
	status: 'present' | 'absent';

	@Column()
	marked_by: number; // userId

	@CreateDateColumn()
	created_at: Date;
}
