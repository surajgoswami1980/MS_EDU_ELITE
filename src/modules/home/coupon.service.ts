import { Injectable,Inject } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CourseCouponRelations } from "./entities/course_coupon_relations.entity";


@Injectable()
export class CouponService{
    constructor(
        @InjectRepository(CourseCouponRelations)
        private readonly courseCouponRelationsModel: Repository<CourseCouponRelations>
      
    ){}

    async getCouponsByCourseId(courseId: number, appId: number){
        return this.courseCouponRelationsModel.find({
            where: {
                course_id: courseId,
                app_id: appId
            }
        });
    }

}