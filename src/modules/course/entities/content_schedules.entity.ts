import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'content_schedules' })
export class ContentSchedules {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  video_id: string;

  @Column()
  live_from: string;

  @Column()
  live_to:string;

  @Column()
  live_status:string;

  @Column()
  doubt_pdf:string;

  @Column()
  chat_node:string;

  @Column()
  public_chat:string;
 
}
