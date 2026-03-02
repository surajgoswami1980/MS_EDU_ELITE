import { Controller, Post, Body, UseGuards, Get, Param, Put, Delete, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { StaffAttendanceService } from './staff-attendence.service';
import { CreateStaffAttendanceDto, UpdateStaffAttendanceDto } from './dto/staff-attendence.dto';

@ApiTags('Staff Attendance')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('staff-attendance')
export class StaffAttendanceController {
	constructor(private readonly service: StaffAttendanceService) {}

	@Permission('mark_staff_attendance')
	@Post()
	mark(@Body() dto: CreateStaffAttendanceDto, @Req() req) {
		return this.service.mark(dto, req.user);
	}

	@Permission('view_staff_attendance')
	@Get(':userId')
	view(@Param('userId') id: number, @Req() req) {
		return this.service.findByUser(id, req.user);
	}

	@Permission('edit_staff_attendance')
	@Put(':id')
	update(@Param('id') id: number, @Body() dto: UpdateStaffAttendanceDto, @Req() req) {
		return this.service.update(id, dto, req.user);
	}

	@Permission('delete_staff_attendance')
	@Delete(':id')
	remove(@Param('id') id: number, @Req() req) {
		return this.service.delete(id, req.user);
	}
}
