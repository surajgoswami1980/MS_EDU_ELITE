import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';


@Entity({ name: 'content_masters' })
export class ContentMasters {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  title: string;

  @Column()
  description:string;

  @Column()
  thumbnail:string;

  
  @Column()
  file_url:string;
 
  @Column()
  file_type:string;
    
  @Column()
  video_type:string;

  @Column()
  is_drm:number;

  @Column()
  is_download:number;

  @Column()
  is_share:number;

  @Column()
  duration:string;

  @Column()
  is_dowload:number;

  @Column({select:false})
  is_deleted:number;
  @Column()
  status:number;  

  @Column()
  created_at: Date;
  
}
