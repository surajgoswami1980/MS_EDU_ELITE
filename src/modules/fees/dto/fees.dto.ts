import { ApiProperty } from '@nestjs/swagger';

export class CreateFeeDto {
	@ApiProperty()
	student_id: number;

	@ApiProperty()
	amount: number;
}

export class UpdateFeeDto {
	@ApiProperty()
	amount?: number;
}
