// attendance/dto/student-attendance.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsIn, IsDateString } from 'class-validator';

export class CreateStudentAttendanceDto {
	@ApiProperty()
	@IsNumber()
	student_id: number;

	@ApiProperty({ example: '2026-02-25' })
	@IsDateString()
	date: string;

	@ApiProperty({ example: 'present' })
	@IsString()
	@IsIn(['present', 'absent'])
	status: 'present' | 'absent';
}

export class UpdateStudentAttendanceDto {
	@ApiProperty({ example: 'present' })
	@IsString()
	@IsIn(['present', 'absent'])
	status: 'present' | 'absent';
}
