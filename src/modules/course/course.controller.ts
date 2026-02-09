import { Body, Controller, Post, UseGuards, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { CourseService } from './course.service';
import { ContentService } from './content.service';
import { Courselists, CourseReviews , SaveCourseReviews,Contents,Classes, CourseComboCompoff } from './dto/course.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiDocs } from 'src/common/decorators/swagger_auth.decorators';



@Controller('course')
export class CourseController {
  constructor(
    private readonly courseService: CourseService,
    private readonly contentService: ContentService,
  ) {}


  @ApiDocs('Get all courses', ['COURSE.COURSE_LIST'], Courselists)
  @Post('all-course')
  async courses(@Body() dto:Courselists){
    return this.courseService.getCourses(dto);
  }


  @ApiDocs('Get course details', ['COURSE.COURSE_DETAILS'], CourseReviews)
  @Post('course-details')
  async courseDetails(@Body() dto:CourseReviews){
    return this.courseService.courseDetails(dto);
  }

  

  @ApiDocs('Get course content', ['COURSE.CONTENT', 'NOT_FOUND'], Contents)
  @Post('content')
  async content(@Body() dto:Contents){
    return this.contentService.getContent(dto);
  }


  @ApiDocs('Get classes based on type', ['COURSE.0_CLASSES','COURSE.1_CLASSES','COURSE.2_CLASSES'], Classes)
  @Post('classes')
  async getClasses(@Body() dto:Classes){
    return this.contentService.getClasses(dto);
  }

  @ApiDocs('Get course combo list', ['COURSE.COMBO_COURSE_LIST','NOT_FOUND'], CourseComboCompoff)
  @Post('combo-course-list')
  async comboCourseList(@Body() dto:CourseComboCompoff){
    return this.courseService.comboCourseList(dto);
  }


  @ApiDocs('Get course compoff list', ['COURSE.COMPOFF_COURSE_LIST','NOT_FOUND'], CourseComboCompoff)
  @Post('compoff-course-list')
  async compoffCourseList(@Body() dto:CourseComboCompoff){
    return this.courseService.compoffCourseList(dto);
  }

  @ApiDocs('Get my courses', ['COURSE.MY_COURSES','NOT_FOUND'])
  @Post('mycourses')
  async mycourses(){
    return this.courseService.getmyCourses();
  }

  @ApiDocs('Get my orders', ['COURSE.MY_ORDERS','NOT_FOUND'])
  @Post('myorders')
  async myorders(){
    return this.courseService.getmyOrders();
  }

  @ApiDocs('Get course reviews', ['COURSE.REVIEW_LIST'], CourseReviews)
  @Post('reviews')
  async reviews(@Body() dto:CourseReviews){
    return this.courseService.getCourseReviews(dto);
  }

  @ApiDocs('Submit course reviews', ['COURSE.REVIEW_SAVED'], SaveCourseReviews)
  @Post('save-review')
  async saveReviews(@Body() dto:SaveCourseReviews){
    return this.courseService.saveCourseReviews(dto);
  }




}
