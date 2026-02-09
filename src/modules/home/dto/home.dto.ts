import { IsNotEmpty, IsNumber,IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class HomeContentDto {
    @ApiProperty({ example: 'Home Page Title',description: 'Title of the Home Page' })
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'This is the home page description', description: 'Description of the Home Page' })
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: 1, description: 'User ID' })
    @IsNumber()
    @IsNotEmpty()
    userId: number;
}