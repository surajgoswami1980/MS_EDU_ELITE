// create-sub-admin.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class CreateSubAdminDto {
	@ApiProperty()
	name: string;

	@ApiProperty()
	email: string;

	@ApiProperty()
	password: string;

	@ApiProperty()
	role_id: number;
}
