import { Injectable,Inject } from "@nestjs/common";
import { BannerMaster } from "./entities/banner.entity";
import { BackendUsers } from "./entities/backend_users.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { InjectModel } from '@nestjs/mongoose';
import { Repository } from "typeorm";
import { Model } from 'mongoose';
import { CourseMaster } from '../course/entities/course.entity'
import { Reviews } from './entities/review.entity';
import { ApplicationDetails } from "../auth/entities/application_details.entity";
import { Notification } from './schemas/notification.schema';
import { NotificationRelation } from './schemas/notification-relation.schema';
import { AppHomeLayouts } from "./entities/app_home_layouts.entity";
import { Redis } from "ioredis";
import { REDIS_CLIENT } from "src/common/providers/redis.provider";




@Injectable()
export class HomeService{
    constructor(
        @InjectRepository(BannerMaster)
        private readonly bannerMasterModel: Repository<BannerMaster>,
        @InjectRepository(BackendUsers)
        private readonly backendUsersModel: Repository<BackendUsers>,
        @InjectRepository(CourseMaster)
        private readonly courseMasterModel: Repository<CourseMaster>,
        @InjectRepository(Reviews)
        private readonly reviewsModel: Repository<Reviews>,
        @InjectRepository(ApplicationDetails)
        private readonly applicationDetailsModel: Repository<ApplicationDetails>,
        @InjectRepository(AppHomeLayouts)
        private readonly appHomeLayoutsModel: Repository<AppHomeLayouts>,
        @Inject(REDIS_CLIENT)
        private readonly redis: Redis,
        // @InjectModel(Notification.name, 'HomeMongo')
        // private readonly notificationModel: Model<Notification>,

        // @InjectModel(NotificationRelation.name, 'HomeMongo')
        // private readonly notificationRelationModel: Model<NotificationRelation>
    ){}

    async content(){
        let cachedDataKey = `home_page_data_${APP_ID}`;
        let cachedData = await this.redis.get(cachedDataKey);
        if (cachedData) {
            return {data:JSON.parse(cachedData),resKey:"HOME.CACHED_PAGE_DATA"}
        }
        let layoutData : any[] = []; 
        let list : any[] = []; 
        let AppHomeLayouts = await this.appHomeLayoutsModel.find({where :{ app_id : APP_ID,status:"1",type:1},order:{position:"ASC"} });
        console.log('AppHomeLayouts',AppHomeLayouts);
        
        if(AppHomeLayouts.length>0){
            for(const layout of AppHomeLayouts){
                console.log('layout',layout);
                if(layout.layout_type == 'layout_top_cards'){       // 1
                    layoutData.push({
                        "layout_type": layout.layout_type,
                        "layout_title": layout.layout_title,
                        "list": [{
                                    "title": "My Courses",
                                    "thumbnail": "https://decicqog4ulhy.cloudfront.net/0/admin_v2/uploads/courses/thumbnail/6977288_1_mycourses.png",
                                    "action_item_type": "my_courses"
                                },{
                                    "title": "My Library",
                                    "thumbnail": "https://decicqog4ulhy.cloudfront.net/0/admin_v2/uploads/courses/thumbnail/6977288_1_mycourses.png",
                                    "action_item_type": "my_library"
                                },{
                                    "title": "Live Test",
                                    "thumbnail": "https://decicqog4ulhy.cloudfront.net/0/admin_v2/uploads/courses/thumbnail/6977288_1_mycourses.png",
                                    "action_item_type": "live_test"
                                }
                            ]
                    });
                }else if(layout.layout_type == 'layout_banner'){       // 3
                    layoutData.push({
                        "layout_type": layout.layout_type,
                        "layout_title": layout.layout_title,
                        "list": await this.bannerlist()
                    });
                }else if(layout.layout_type == 'layout_feature'){       // 5
                    layoutData.push({
                        "layout_type": layout.layout_type,
                        "layout_title": layout.layout_title,
                        "list": [{
                                    "id":"12",
                                    "title": "Live Courses",
                                    "thumbnail": "https://decicqog4ulhy.cloudfront.net/0/admin_v2/uploads/courses/thumbnail/999822_1_livecourses.png",
                                    "redirect": "live_courses"
                                },{
                                    "id":"13",
                                    "title": "Recorded Courses",
                                    "thumbnail": "https://decicqog4ulhy.cloudfront.net/0/admin_v2/uploads/courses/thumbnail/999822_1_livecourses.png",
                                    "redirect": "live_test"
                                },{
                                    "id":"14",
                                    "title": "Books",
                                    "thumbnail": "https://decicqog4ulhy.cloudfront.net/0/admin_v2/uploads/courses/thumbnail/999822_1_livecourses.png",
                                    "redirect": "live_test"
                                },{
                                    "id":"14",
                                    "title": "Free Content",
                                    "thumbnail": "https://decicqog4ulhy.cloudfront.net/0/admin_v2/uploads/courses/thumbnail/999822_1_livecourses.png",
                                    "redirect": "live_test"
                                }]
                    });
                }else if(layout.layout_type == 'layout_our_educators'){       // 6
                    layoutData.push({
                        "layout_type": layout.layout_type,
                        "layout_title": layout.layout_title,
                        "list": await this.educatorList()
                    });
                }else if(layout.layout_type == 'layout_trending_course'){       // 7
                    layoutData.push({
                        "layout_type": layout.layout_type,
                        "layout_title": layout.layout_title,
                        "list": await this.trendingCourseList()
                    });
                }else if(layout.layout_type == 'layout_social_icon'){       // 8
                    layoutData.push({
                        "layout_type": layout.layout_type,
                        "layout_title": layout.layout_title,
                        "list": await this.applicationDetails()
                    });
                }else if(layout.layout_type == 'layout_review'){       // 9
                    layoutData.push({
                        "layout_type": layout.layout_type,
                        "layout_title": layout.layout_title,
                        "list": await this.getLatestReviewsWithUser()
                    });
                }else {             // 2,4,others
                    layoutData.push({
                        "layout_type": layout.layout_type,
                        "layout_title": layout.layout_title,
                        "list": []
                    });
                }
            }  
        }
        this.redis.set(cachedDataKey, JSON.stringify(layoutData), 'EX', 60); // Cache for 1 minute
        return {data:layoutData,resKey:"HOME.PAGE_DATA"}
    }

    private async bannerlist(){
        return this.bannerMasterModel.find({where :{ app_id : APP_ID} });
    }
    private async educatorList(){
        return this.backendUsersModel.find({select:['id','name','profile_image','work_exp','about_user'],where :{ app_id : APP_ID } });
    }
    private async trendingCourseList(){
        return this.courseMasterModel.find({where :{ app_id : APP_ID,is_trending:1} });
    }
    private async applicationDetails(){
        let data =  await this.applicationDetailsModel.findOne({
        select:['social_links'],
        where:[{app_id:APP_ID}]
        });
        return data?.social_links || null;
    }
    private async getLatestReviews() {
       return this.reviewsModel.find({select:['user_id','rating','review','created_at'],where :{ app_id : APP_ID,status:'approved',target_type:'app'} });
    }
    private async getLatestReviewsWithUser() {
        const reviews = await this.reviewsModel.find({
            where: { target_type: 'app' },
            relations: ['userdetails'], // auto LEFT JOIN users ON reviews.user_id = users.id
            order: { created_at: 'DESC' },
            take: 5,
        });
        // Map to desired frontend JSON
        return reviews.map(r => ({
            user_id: r.userdetails.id.toString(),
            name: r.userdetails.name,
            rating: r.rating,
            review: r.review,
            profile: "https://decicqog4ulhy.cloudfront.net/0/admin_v2/uploads/courses/thumbnail/3685127_1_userprofile.png",
        }));
    }

//     async getUserNotifications(userId: number) {
//     const relations = await this.notificationRelationModel.find({ userId }).lean();
//     const ids = relations.map((r) => r.notification_id);

//     const notifications = await this.notificationModel
//       .find({ _id: { $in: ids } })
//       .sort({ createdAt: -1 })
//       .lean();

//     return notifications.map((n) => ({
//       ...n,
//       read_status: relations.find((r) => r.notification_id === n._id.toString())?.read_status || false,
//     }));
//   }

}