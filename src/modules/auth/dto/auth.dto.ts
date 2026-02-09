import { IsString, IsIn, IsOptional, IsNotEmpty,IsEmail, IsMobilePhone, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class LoginRequestDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: '8429012484', description: 'User mobile number' })
  mobile: string;   // email OR 10-digit mobile

  @ApiProperty({ example: 1, description: 'Mobile OTP Login method: 0 = disable, 1 = Enable' })
  @IsOptional()
  @IsIn([0, 1])
  mobile_otp_login: 0 | 1;    // 0 = disable, 1 = enable

  @ApiProperty({ example: 0, description: 'Email OTP Login method: 0 = disable, 1 = Enable' })
  @IsOptional()
  @IsIn([0, 1])
  email_otp_login: 0 | 1;    // 0 = disable, 1 = enable

  @ApiProperty({ example: 0, description: 'Email Password Login method: 0 = disable, 1 = Enable' })
  @IsOptional()
  @IsIn([0, 1])
  email_password_login: 0 | 1;    // 0 = disable, 1 = enable

  @ApiProperty({ example: 0, description: 'Mobile Password Login method: 0 = disable, 1 = Enable' })
  @IsOptional()
  @IsIn([0, 1])
  mobile_password_login: 0 | 1;    // 0 = disable, 1 = enable

  @ApiProperty({ example: 'strong@123', description: 'User password (required if isOtpLogin = 0)' })
  /* only required when isOtpLogin = 0 */
  @IsOptional()
  @IsString()
  password?: string;

  @ApiProperty({ example: '123456', description: 'OTP code (required if isOtpLogin = 1)' })
  @IsOptional()
  @IsString()
  otp: string; 
}

export class CheckUserDto {
  @ApiProperty({ example: '8429012484', description: 'User mobile number' })
  @IsString()
  @IsNotEmpty()
  mobile: string;   // email OR 10-digit mobile

  @ApiProperty({ example: 1, description: 'Mobile OTP Login method: 0 = disable, 1 = Enable' })
  @IsOptional()
  @IsIn([0, 1])
  mobile_otp_login: 0 | 1;    // 0 = disable, 1 = enable

  @ApiProperty({ example: 0, description: 'Email OTP Login method: 0 = disable, 1 = Enable' })
  @IsOptional()
  @IsIn([0, 1])
  email_otp_login: 0 | 1;    // 0 = disable, 1 = enable

  @ApiProperty({ example: 0, description: 'Email Password Login method: 0 = disable, 1 = Enable' })
  @IsOptional()
  @IsIn([0, 1])
  email_password_login: 0 | 1;    // 0 = disable, 1 = enable

  @ApiProperty({ example: 0, description: 'Mobile Password Login method: 0 = disable, 1 = Enable' })
  @IsOptional()
  @IsIn([0, 1])
  mobile_password_login: 0 | 1;    // 0 = disable, 1 = enable

}

export class VerifyOtpDto {
  @ApiProperty({ example: '8429012484', description: 'User mobile number' })
  @IsString()
  @IsNotEmpty()
  mobile: string;   // email OR 10-digit mobile

  @ApiProperty({ example: '123456', description: 'OTP code' })
  @IsString()
  @IsNotEmpty()
  otp: string;

}

export class ForgotPasswordDto {
  @ApiProperty({ example: '8429012484', description: 'User mobile number' })
  @IsString()
  @IsNotEmpty()
  mobile: string;   // email OR 10-digit mobile
}

export class CreateUserDto {

  @ApiProperty({ example: 'deepak.maurya@appsquadz.co', description: 'User email address' })
  @IsEmail({}, { message: 'Invalid e-mail format' })
  email: string;

  @ApiProperty({ example: '8429012484', description: 'User mobile number' })
  @IsMobilePhone()
  mobile: string;


  @ApiProperty({ example: 'strong@123', description: 'User password' })
  @IsString()
  @MinLength(6,   { message: 'Password must be ≥ 6 characters' })
  @MaxLength(64,  { message: 'Password must be ≤ 64 characters' })
  password: string;

  @ApiProperty({ example: 'Deepak Maurya', description: 'User full name' })
  @IsString()
  name:string;

  @ApiProperty({ example: '+91', description: 'User country code' })
  @IsString()
  c_code:string;

  @ApiProperty({ example: 'dfg1xcvbcvcvcnvnnewwsdfwerw234567890', description: 'User device token' })
  @IsString()
  device_token: string;

  @IsString()
  app_id: string;

}