import { ApiProperty } from '@nestjs/swagger';

export class CreatePermissionDto {
	@ApiProperty()
	name: string;
}

export class UpdatePermissionDto {
	@ApiProperty()
	name: string;
}

export class CreateRoleDto {
	@ApiProperty()
	name: string;
	level: number;
}

export class CreateSchoolDto {
	@ApiProperty()
	name: string;
	email: string;
	admin_name: string;
	admin_email: string;
	admin_password: string;
}

export class AssignSchoolPermissionDto {
	@ApiProperty()
	school_id: number;
	permission_ids: number[];
}
