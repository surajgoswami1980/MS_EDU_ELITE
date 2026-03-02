import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StaffAttendance } from './entity/staff-attendence.entity';

@Injectable()
export class StaffAttendanceService {
	constructor(
		@InjectRepository(StaffAttendance)
		private repo: Repository<StaffAttendance>,
	) {}

	async mark(dto, user) {
		const exists = await this.repo.findOne({
			where: {
				user_id: dto.user_id,
				date: dto.date,
			},
		});

		if (exists) throw new BadRequestException('Already marked');

		return this.repo.save({
			school_id: user.schoolId,
			user_id: dto.user_id,
			date: dto.date,
			status: dto.status,
			marked_by: user.userId,
		});
	}

	async findByUser(userId: number, user) {
		if (user.schoolId === 0) return this.repo.find({ where: { user_id: userId } });

		return this.repo.find({
			where: {
				user_id: userId,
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
