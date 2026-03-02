// attendance/dto/attendance-query.dto.ts

import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsDateString } from 'class-validator';

export class AttendanceQueryDto {
	@ApiPropertyOptional({ example: '2026-02-01' })
	@IsOptional()
	@IsDateString()
	from?: string;

	@ApiPropertyOptional({ example: '2026-02-28' })
	@IsOptional()
	@IsDateString()
	to?: string;
}
