// attendance/entity/staff-attendance.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('staff_attendance')
export class StaffAttendance {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	user_id: number; // teacher/admin/superadmin

	@Column()
	date: string;

	@Column()
	status: 'present' | 'absent';

	@Column()
	marked_by: number;

	@CreateDateColumn()
	created_at: Date;
}
