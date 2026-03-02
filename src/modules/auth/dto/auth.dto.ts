import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginRequestDto {
	@ApiProperty({
		example: 'admin@school.com',
		description: 'User email address',
	})
	@IsEmail()
	@IsNotEmpty()
	email: string;

	@ApiProperty({
		example: 'Strong@123',
		description: 'User password',
	})
	@IsNotEmpty()
	@MinLength(6)
	password: string;
}
