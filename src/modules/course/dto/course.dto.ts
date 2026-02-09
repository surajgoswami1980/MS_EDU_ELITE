import {IsString,IsNumber,IsNotEmpty, IsOptional,IsIn} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class Courselists {
    @ApiProperty({ example: '1', description: 'Category ID' })
    @IsString() cat_id: string;
    
    @ApiProperty({ example: '1', description: 'Page number' })
    @IsNotEmpty()
    @IsString() page: string;

    @ApiProperty({ example: 'keyword', description: 'Search keyword' })
    @IsOptional()
    @IsString() keyword: string;
}

export class CourseReviews {
    @ApiProperty({ example: '1', description: 'Course ID' })
    @IsNotEmpty()
    @IsString() course_id: string;
}

export class CourseComboCompoff {
    @ApiProperty({ example: '1', description: 'Course ID' })
    @IsNotEmpty()
    @IsString() course_id: string;

    @ApiProperty({ example: '1', description: 'Page number' })
    @IsNotEmpty()
    @IsString() page: string;
}

export class SaveCourseReviews {
        @ApiProperty({ example: '1', description: 'Start rating' })
        @IsIn(['1', '2','3','4','5'], { message: 'type must be one of the following values: 1, 2, 3, 4, 5' })
        @IsNotEmpty() @IsString() rating: string;
        @ApiProperty({ example: '10', description: 'Target ID (course_id, content_id etc based on target_type)' })
        @IsString() target_id: string;
        @ApiProperty({ example: 'course', description: 'Target Type (course, content etc)' })
        @IsString() target_type: string;
        @ApiProperty({ example: 'Course are very informative and helpful.', description: 'Review Text' })
        @IsNotEmpty() @IsString() review: string;
}

export class Contents {
        @ApiProperty({ example: '142', description: 'Course ID' })
        @IsNotEmpty() @IsString() course_id: string;
        @ApiProperty({ example: '123', description: 'Folder ID (optional)' })
        @IsOptional() @IsString() folder_id: string;
        @ApiProperty({ example: '1', description: 'Page number' })
        @IsNotEmpty()
        @IsString() page: string;
}

export class Classes {
        @ApiProperty({ example: '142', description: 'type must be one of the following values: 0-> upcoming, 1-> live, 2-> completed' })
        @IsString()
        @IsIn(['0', '1', '2'], { message: 'type must be one of the following values: 0-> upcoming, 1-> live, 2-> completed' })
        type: string; // 0,1,2
        
        @ApiProperty({ example: '1', description: 'Page number' })
        @IsNotEmpty()
        @IsString() page: string;
}