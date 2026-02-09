import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseController } from './course.controller';
import { CourseService } from './course.service';
import { ContentService } from './content.service';
import { CourseMaster } from './entities/course.entity';
import { Reviews } from '../home/entities/review.entity';
import { RelatedCourses } from './entities/related_courses.entity';
import { Coursefaqs } from './entities/course_faqs.entity';
import { CourseComboRelations } from './entities/course_combo_relations.entity';
import { CourseComOffRelations } from './entities/course_comp_off_relations.entity';

import { CourseFolderRelations } from './entities/course_folder_relations.entity';
import { CourseContentRelations } from './entities/course_content_relations.entity';
import { ContentMasters } from './entities/content_masters.entity';
import { ContentSchedules } from './entities/content_schedules.entity';
import { Transactions } from './entities/transactions.entity';
import { BackendUsers } from '../home/entities/backend_users.entity';
import { AppHomeLayouts } from '../home/entities/app_home_layouts.entity'  







@Module({
  imports: [TypeOrmModule.forFeature([CourseMaster,Reviews,RelatedCourses,Coursefaqs,CourseComboRelations,CourseComOffRelations,CourseFolderRelations,CourseContentRelations,CourseContentRelations,ContentMasters,ContentSchedules,Transactions,BackendUsers,AppHomeLayouts])],
  providers: [CourseService, ContentService],
  controllers: [CourseController],
})
export class CourseModule {}