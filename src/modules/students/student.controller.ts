import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';
import { StudentService } from './student.service';
@ApiTags('Students')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('students')
export class StudentController {
	constructor(private readonly service: StudentService) {}

	@Permission('create_student')
	@Post()
	create(@Body() dto, @Req() req) {
		return this.service.create(dto, req.user);
	}

	@Permission('view_student')
	@Get()
	findAll(@Req() req) {
		return this.service.findAll(req.user);
	}

	@Permission('edit_student')
	@Put(':id')
	update(@Param('id') id, @Body() dto, @Req() req) {
		return this.service.update(id, dto, req.user);
	}

	@Permission('delete_student')
	@Delete(':id')
	remove(@Param('id') id, @Req() req) {
		return this.service.delete(id, req.user);
	}
}
