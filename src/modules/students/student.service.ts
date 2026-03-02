import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entity/student.entity';

@Injectable()
export class StudentService {
	constructor(
		@InjectRepository(Student)
		private studentRepo: Repository<Student>,
	) {}

	async create(dto, user) {
		return this.studentRepo.save({
			...dto,
			school_id: user.schoolId,
		});
	}

	async findAll(user) {
		if (user.schoolId === 0) return this.studentRepo.find();

		return this.studentRepo.find({
			where: { school_id: user.schoolId },
		});
	}

	async update(id: number, dto, user) {
		const student = await this.studentRepo.findOne({ where: { id } });

		if (!student) throw new NotFoundException();

		if (user.schoolId !== 0 && student.school_id !== user.schoolId) throw new ForbiddenException();

		Object.assign(student, dto);
		return this.studentRepo.save(student);
	}

	async delete(id: number, user) {
		const student = await this.studentRepo.findOne({ where: { id } });

		if (!student) throw new NotFoundException();

		if (user.schoolId !== 0 && student.school_id !== user.schoolId) throw new ForbiddenException();

		await this.studentRepo.delete(id);
		return { message: 'Deleted' };
	}
}
