// attendance/dto/bulk-attendance.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsArray, ValidateNested, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

class StudentAttendanceItem {
	@ApiProperty()
	student_id: number;

	@ApiProperty({ example: 'present' })
	status: 'present' | 'absent';
}

export class BulkStudentAttendanceDto {
	@ApiProperty({ example: '2026-02-25' })
	@IsDateString()
	date: string;

	@ApiProperty({ type: [StudentAttendanceItem] })
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => StudentAttendanceItem)
	students: StudentAttendanceItem[];
}
