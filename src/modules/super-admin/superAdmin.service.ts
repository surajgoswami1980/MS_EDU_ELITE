import { Injectable, ForbiddenException, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import * as bcrypt from 'bcryptjs';

import { Permission } from '../permissions/entity/permissions.entity';
import { Role } from '../roles/entity/roles.entity';
import { School } from '../school/entity/schools.entity';
import { User } from '../auth/entities/user.entity';
import { SchoolAllowedPermission } from '../school/entity/school-permission.entity';
import { RolePermission } from '../roles/entity/role_permission.entity';

@Injectable()
export class SuperAdminService {
	constructor(
		@InjectRepository(Permission)
		private permissionRepo: Repository<Permission>,

		@InjectRepository(Role)
		private roleRepo: Repository<Role>,

		@InjectRepository(School)
		private schoolRepo: Repository<School>,

		@InjectRepository(User)
		private userRepo: Repository<User>,

		@InjectRepository(SchoolAllowedPermission)
		private schoolAllowedRepo: Repository<SchoolAllowedPermission>,

		@InjectRepository(RolePermission)
		private rolePermissionRepo: Repository<RolePermission>,
	) {}

	/* ===========================
     PERMISSION CRUD (SUPER ONLY)
     =========================== */

	async createPermission(name: string) {
		const exists = await this.permissionRepo.findOne({ where: { name } });
		if (exists) throw new BadRequestException('Permission already exists');

		return this.permissionRepo.save({ name });
	}

	async updatePermission(id: number, name: string) {
		const permission = await this.permissionRepo.findOne({ where: { id } });
		if (!permission) throw new NotFoundException();

		permission.name = name;
		return this.permissionRepo.save(permission);
	}

	async deletePermission(id: number) {
		await this.permissionRepo.delete(id);
		return { message: 'Permission deleted' };
	}

	/* ===========================
     SYSTEM ROLE CRUD (SUPER ONLY)
     =========================== */

	async createSystemRole(name: string, level: number) {
		return this.roleRepo.save({
			name,
			school_id: 0,
			level,
		});
	}

	async updateRole(roleId: number, dto, user) {
		const role = await this.roleRepo.findOne({ where: { id: roleId } });
		if (!role) throw new NotFoundException();

		// Super admin can edit all
		if (user.schoolId !== 0 && role.school_id !== user.schoolId) throw new ForbiddenException();

		role.name = dto.name ?? role.name;
		role.level = dto.level ?? role.level;

		return this.roleRepo.save(role);
	}

	async deleteRole(roleId: number, user) {
		const role = await this.roleRepo.findOne({ where: { id: roleId } });
		if (!role) throw new NotFoundException();

		if (user.schoolId !== 0 && role.school_id !== user.schoolId) throw new ForbiddenException();

		await this.roleRepo.delete(roleId);
		return { message: 'Role deleted' };
	}

	/* ===========================
     SCHOOL CRUD
     =========================== */

	async createSchool(dto) {
		const school = await this.schoolRepo.save({
			name: dto.name,
			email: dto.email,
		});

		const schoolAdminRole = await this.roleRepo.save({
			name: 'school_admin',
			school_id: school.id,
			level: 80,
		});

		const hashed = await bcrypt.hash(dto.admin_password, 10);

		await this.userRepo.save({
			name: dto.admin_name,
			email: dto.admin_email,
			password: hashed,
			school_id: school.id,
			role: schoolAdminRole,
		});

		return school;
	}

	async updateSchool(id: number, dto) {
		const school = await this.schoolRepo.findOne({ where: { id } });
		if (!school) throw new NotFoundException();

		Object.assign(school, dto);
		return this.schoolRepo.save(school);
	}

	async deleteSchool(id: number) {
		await this.schoolRepo.delete(id);
		return { message: 'School deleted' };
	}

	/* ===========================
     ASSIGN PERMISSIONS TO SCHOOL
     =========================== */

	async assignPermissionsToSchool(school_id: number, permission_ids: number[]) {
		await this.schoolAllowedRepo.delete({ school_id });

		const data = permission_ids.map((permission_id) => ({
			school_id,
			permission_id,
		}));

		await this.schoolAllowedRepo.save(data);

		return { message: 'School permissions updated' };
	}

	/* ===========================
     SCHOOL ROLE PERMISSION ASSIGN
     =========================== */

	async assignPermissionToRole(roleId: number, permissionIds: number[], user) {
		const role = await this.roleRepo.findOne({ where: { id: roleId } });
		if (!role) throw new NotFoundException();

		if (user.schoolId !== 0 && role.school_id !== user.schoolId) throw new ForbiddenException();

		// School restriction
		if (user.schoolId !== 0) {
			const allowed = await this.schoolAllowedRepo.find({
				where: {
					school_id: user.schoolId,
					permission_id: In(permissionIds),
				},
			});

			if (allowed.length !== permissionIds.length)
				throw new ForbiddenException('Permission not allowed by Super Admin');
		}

		await this.rolePermissionRepo.delete({ role_id: roleId });

		const data = permissionIds.map((permission_id) => ({
			role_id: roleId,
			permission_id,
		}));

		await this.rolePermissionRepo.save(data);

		return { message: 'Role permissions updated' };
	}

	/* ===========================
     CREATE USER (SCHOOL LEVEL)
     =========================== */

	async createUser(dto, user) {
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
