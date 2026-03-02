import { Controller, Post, Body, UseGuards, Req, Get, Param, Put, Delete } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PermissionGuard } from 'src/common/guards/permissions.guard';
import { Permission } from 'src/common/decorators/permission.decorators';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { StudentAttendanceService } from './student-attendence.service';
import { CreateStudentAttendanceDto, UpdateStudentAttendanceDto } from './dto/student-attendence.dto';

@ApiTags('Student Attendance')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), PermissionGuard)
@Controller('student-attendance')
export class StudentAttendanceController {
	constructor(private readonly service: StudentAttendanceService) {}

	@Permission('mark_student_attendance')
	@Post()
	mark(@Body() dto: CreateStudentAttendanceDto, @Req() req) {
		return this.service.mark(dto, req.user);
	}

	@Permission('view_student_attendance')
	@Get(':studentId')
	view(@Param('studentId') id: number, @Req() req) {
		return this.service.findByStudent(id, req.user);
	}

	@Permission('edit_student_attendance')
	@Put(':id')
	update(@Param('id') id: number, @Body() dto: UpdateStudentAttendanceDto, @Req() req) {
		return this.service.update(id, dto, req.user);
	}

	@Permission('delete_student_attendance')
	@Delete(':id')
	remove(@Param('id') id: number, @Req() req) {
		return this.service.delete(id, req.user);
	}
}
