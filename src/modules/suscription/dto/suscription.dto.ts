// subscriptions/dto/subscription.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsBoolean } from 'class-validator';

export class CreatePlanDto {
	@ApiProperty()
	@IsString()
	name: string;

	@ApiProperty()
	@IsNumber()
	price: number;

	@ApiProperty()
	@IsNumber()
	duration_days: number;

	@ApiProperty()
	@IsNumber()
	max_students: number;

	@ApiProperty()
	@IsNumber()
	max_teachers: number;

	@ApiProperty()
	@IsNumber()
	max_admins: number;

	@ApiProperty()
	@IsBoolean()
	allow_results: boolean;

	@ApiProperty()
	@IsBoolean()
	allow_attendance: boolean;

	@ApiProperty()
	@IsBoolean()
	allow_fees: boolean;

	@ApiProperty()
	@IsBoolean()
	allow_api_access: boolean;
}

export class AssignPlanDto {
	@ApiProperty()
	school_id: number;

	@ApiProperty()
	plan_id: number;
}
