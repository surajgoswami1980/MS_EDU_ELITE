import { Body, Controller, Post, Get,Req, UseGuards } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport';
import { HomeService } from './home.service';
import { CouponService } from './coupon.service'
import { ApiDocs } from 'src/common/decorators/swagger_auth.decorators';



@Controller('home')
export class HomeController{
    constructor(
        private readonly homeService:HomeService,
        private readonly couponService:CouponService
    ){}

    @ApiDocs('Get home page content', ['HOME.PAGE_DATA'])
    @Post('content')
    // @UseGuards(AuthGuard('jwt-refresh'))
    async homeContent(){
        return this.homeService.content();
    }

    @Post('course-coupons')
    async getCourseCoupons(@Body('courseId') courseId: number, @Body('appId') appId: number) {
        return this.couponService.getCouponsByCourseId(courseId, appId);
    }


    

    // @Get('notifications')
    // async getNotifications(){
    //     return this.homeService.getUserNotifications(12);
    // }
}