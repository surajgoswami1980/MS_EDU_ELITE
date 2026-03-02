// attendance/dto/staff-attendance.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsIn, IsDateString } from 'class-validator';

export class CreateStaffAttendanceDto {
	@ApiProperty()
	@IsNumber()
	user_id: number;

	@ApiProperty({ example: '2026-02-25' })
	@IsDateString()
	date: string;

	@ApiProperty({ example: 'present' })
	@IsString()
	@IsIn(['present', 'absent'])
	status: 'present' | 'absent';
}

export class UpdateStaffAttendanceDto {
	@ApiProperty()
	@IsString()
	@IsIn(['present', 'absent'])
	status: 'present' | 'absent';
}
