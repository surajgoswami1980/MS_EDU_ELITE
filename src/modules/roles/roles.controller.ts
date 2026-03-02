import { Controller, Post, Body, UseGuards, Param, Req } from '@nestjs/common';
import { RolesService } from './roles.service';
import { AssignRolePermissionDto } from './dto/roles.dto';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './entity/roles.entity';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Roles')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('roles')
export class RolesController {
	constructor(private readonly rolesService: RolesService) {}
	@Permission('assign_permission')
	@Post(':roleId/assign-permission')
	assignPermission(@Param('roleId') roleId: number, @Body() dto: AssignRolePermissionDto, @Req() req) {
		return this.rolesService.assignPermission(roleId, dto, req.user);
	}
}
