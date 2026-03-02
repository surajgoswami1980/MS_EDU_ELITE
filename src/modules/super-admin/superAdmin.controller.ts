import { Controller, Post, Body, UseGuards, Param, Req } from '@nestjs/common';
import { SuperAdminService } from './superAdmin.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';

@ApiTags('Super Admin')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('super-admin')
export class SuperAdminController {
	constructor(private readonly service: SuperAdminService) {}

	@Permission('create_permission')
	@Post('permission')
	createPermission(@Body('name') name: string) {
		return this.service.createPermission(name);
	}

	@Permission('create_role')
	@Post('system-role')
	createSystemRole(@Body() dto) {
		return this.service.createSystemRole(dto.name, dto.level);
	}

	@Permission('create_school')
	@Post('school')
	createSchool(@Body() dto) {
		return this.service.createSchool(dto);
	}

	@Permission('assign_school_permission')
	@Post('school/:id/permissions')
	assignSchoolPermission(@Param('id') id: number, @Body() body) {
		return this.service.assignPermissionsToSchool(id, body.permission_ids);
	}

	@Permission('assign_permission')
	@Post('role/:id/permissions')
	assignRolePermission(@Param('id') id: number, @Body() body, @Req() req) {
		return this.service.assignPermissionToRole(id, body.permission_ids, req.user);
	}
}
