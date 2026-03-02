import { ApiProperty } from '@nestjs/swagger';
export class CreateStudentDto {
	@ApiProperty()
	name: string;
	@ApiProperty()
	class_name: string;
	@ApiProperty()
	roll_number: string;
	@ApiProperty()
	parent_name: string;
	@ApiProperty()
	phone: string;
}
