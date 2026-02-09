import { Injectable,Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CourseContentRelations } from './entities/course_content_relations.entity';
import { CourseFolderRelations } from './entities/course_folder_relations.entity';
import { ContentMasters } from './entities/content_masters.entity';
import { ContentSchedules } from './entities/content_schedules.entity';
import { attachPagination } from 'src/common/helpers/pagination.helper';




@Injectable()
export class ContentService {
  private readonly otpTTL: number;
  private readonly redisOtpKey: string;
  
  constructor(
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    @InjectRepository(CourseContentRelations)
    private readonly CourseContentRelationModel: Repository<CourseContentRelations>,
    @InjectRepository(CourseFolderRelations)
    private readonly CourseFolderRelationModel: Repository<CourseFolderRelations>,
    @InjectRepository(ContentMasters)
    private readonly ContentMasterModel: Repository<ContentMasters>,
    @InjectRepository(ContentSchedules)
    private readonly ContentSchedulesModel: Repository<ContentSchedules>,

  ) {
    this.otpTTL = +this.config.get<number>('OTP_TTL', 3600);
    this.redisOtpKey = 'redisOtpKey';
  }


  aliasSelect(fields: string[], alias: string) {
    return fields.map(f => `${alias}.${f} AS ${f}`);
  }

  async getContent(req:any){
    let parent_id = req.folder_id?req.folder_id:0;
    let foldercontent:any=[];
      if(req.page==1){
        foldercontent = await this.CourseFolderRelationModel.createQueryBuilder('cfr')
          .leftJoin('folder_masters', 'fm', 'fm.id = cfr.folder_id')
          .select(this.aliasSelect(['id'], 'cfr'))
          .addSelect(this.aliasSelect(['title','id','parent_id','icon','content_counts'], 'fm'))
          .where('cfr.course_id = :course_id', { course_id: req.course_id })
          .andWhere('cfr.status = :status', { status: 1 })
          .andWhere('fm.parent_id = :parent_id', { parent_id: parent_id })
          .getRawMany();
          // console.log('content',foldercontent);
      }

      const filecontentQuery = this.CourseContentRelationModel.createQueryBuilder('ccr')
      .leftJoin('content_masters', 'cm', 'cm.id = ccr.content_id')
      .select(this.aliasSelect(['id','name','content_type'], 'ccr'))
      .addSelect(this.aliasSelect(['title','description','thumbnail','file_url','file_type','video_type','is_drm','is_download','is_share','duration'], 'cm'))
      .where('ccr.app_id = :app_id AND cm.app_id = :app_id', { app_id: APP_ID })
      .andWhere('ccr.course_id = :course_id', { course_id: req.course_id })
      .andWhere('ccr.status = :status AND cm.status = :status AND cm.is_deleted = :is_deleted', { status: 1, is_deleted: 0 })
      .andWhere('ccr.folder_id = :folder_id', { folder_id: parent_id });
      if (req.page > 0) attachPagination(filecontentQuery, req.page);
      const filecontent = await filecontentQuery.getRawMany();
      // console.log('filecontent',filecontent);

      if(filecontent.length>0 || foldercontent.length>0){
        return {data:{"folder_list":foldercontent,'file_list':filecontent},resKey:'COURSE.CONTENT'};
      }
      return {data:[],resKey:'NOT_FOUND'};
    }

    async getClasses(req:any){
      console.log('req',req);
      const page = Number(req.page) || 1;  // current page
      const limit = 5; // default 5 items per page
      const offset = (page - 1) * limit;
      const query =  this.ContentSchedulesModel.createQueryBuilder('cs')
      .leftJoin('course_content_relations', 'ccr', 'ccr.content_id = cs.video_id')
      .leftJoin('content_masters', 'cm', 'cm.id = cs.video_id')
      .select(this.aliasSelect(['id','video_id','live_from','live_to','live_status','doubt_pdf','chat_node','public_chat'], 'cs'))
      .addSelect(this.aliasSelect(['title','description','thumbnail','file_url','file_type','video_type','is_drm','is_download','is_share','duration'], 'cm'))
      .where('cs.app_id = :app_id', { app_id: APP_ID })
      .andWhere('cs.live_status = :live_status', { live_status: req.type })  // upcoming, live, completed
      .andWhere('ccr.status = :status AND cm.status = :status AND cm.is_deleted = :is_deleted', { status: 1, is_deleted: 0 });
      if (req.page > 0) attachPagination(query, req.page);
      const classes = await query.getRawMany();
      if(classes.length>0){
        let resKey = 'COURSE.'+req.type+'_CLASSES';
        return {data:classes,resKey:resKey};
      }else{
        return {data:[],resKey:'NOT_FOUND'};
      }
      // Placeholder implementation for live class retrieval
    }

    
}
