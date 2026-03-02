import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';
import { SchoolAdminService } from './school.service';

@ApiTags('School Admin')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('school-admin')
export class SchoolAdminController {
	constructor(private readonly service: SchoolAdminService) {}

	@Permission('create_sub_admin')
	@Post('sub-admin')
	createSubAdmin(@Body() dto, @Req() req) {
		return this.service.createSubAdmin(dto, req.user);
	}
}
