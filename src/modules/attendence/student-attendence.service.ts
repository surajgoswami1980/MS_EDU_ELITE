// attendance/student-attendance.service.ts
import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudentAttendance } from './entity/student-attendence.entity';

@Injectable()
export class StudentAttendanceService {
	constructor(
		@InjectRepository(StudentAttendance)
		private repo: Repository<StudentAttendance>,
	) {}

	async mark(dto, user) {
		// prevent duplicate same day entry
		const exists = await this.repo.findOne({
			where: {
				student_id: dto.student_id,
				date: dto.date,
			},
		});

		if (exists) throw new BadRequestException('Attendance already marked');

		return this.repo.save({
			school_id: user.schoolId,
			student_id: dto.student_id,
			date: dto.date,
			status: dto.status,
			marked_by: user.userId,
		});
	}

	async findByStudent(studentId: number, user) {
		if (user.schoolId === 0) return this.repo.find({ where: { student_id: studentId } });

		return this.repo.find({
			where: {
				student_id: studentId,
				school_id: user.schoolId,
			},
		});
	}

	async update(id: number, dto, user) {
		const record = await this.repo.findOne({ where: { id } });

		if (!record) throw new NotFoundException();

		if (user.schoolId !== 0 && record.school_id !== user.schoolId) throw new ForbiddenException();

		record.status = dto.status;
		return this.repo.save(record);
	}

	async delete(id: number, user) {
		const record = await this.repo.findOne({ where: { id } });

		if (!record) throw new NotFoundException();

		if (user.schoolId !== 0 && record.school_id !== user.schoolId) throw new ForbiddenException();

		await this.repo.delete(id);
		return { message: 'Deleted' };
	}
}
