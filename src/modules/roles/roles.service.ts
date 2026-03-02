import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entity/roles.entity';
import { RolePermission } from './entity/role_permission.entity';
import { SchoolAllowedPermission } from '../school/entity/school-permission.entity';

@Injectable()
export class RolesService {
	constructor(
		@InjectRepository(Role)
		private roleRepo: Repository<Role>,
		@InjectRepository(RolePermission)
		private rolePermissionRepo: Repository<RolePermission>,
		@InjectRepository(SchoolAllowedPermission)
		private schoolAllowedRepo: Repository<SchoolAllowedPermission>,
	) {}

	async assignPermission(roleId: number, dto, user) {
		// Check school isolation
		const role = await this.roleRepo.findOne({ where: { id: roleId } });

		if (!role) throw new ForbiddenException('Role not found');

		if (user.schoolId !== 0 && role.school_id !== user.schoolId) throw new ForbiddenException();

		// Check allowed permission
		if (user.schoolId !== 0) {
			const allowed = await this.schoolAllowedRepo.findOne({
				where: { school_id: user.schoolId, permission_id: dto.permission_id },
			});

			if (!allowed) throw new ForbiddenException('Permission not allowed by Super Admin');
		}

		// Assign
		await this.rolePermissionRepo.save({
			role_id: roleId,
			permission_id: dto.permission_id,
		});

		return { message: 'Assigned successfully' };
	}
}
