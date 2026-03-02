import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../auth/entities/user.entity';
import { Role } from '../roles/entity/roles.entity';

@Injectable()
export class SchoolAdminService {
	constructor(
		@InjectRepository(User)
		private userRepo: Repository<User>,

		@InjectRepository(Role)
		private roleRepo: Repository<Role>,
	) {}

	async createSubAdmin(dto, user) {
		const role = await this.roleRepo.findOne({
			where: { id: dto.role_id },
		});

		if (!role) throw new NotFoundException();

		if (role.school_id !== user.schoolId) throw new ForbiddenException();

		const hashed = await bcrypt.hash(dto.password, 10);

		return this.userRepo.save({
			name: dto.name,
			email: dto.email,
			password: hashed,
			school_id: user.schoolId,
			role,
		});
	}
}
