import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'course_content_relations' })
export class CourseContentRelations {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  name: string;

  @Column()
  course_id: string;

  @Column()
  content_type:string;

  @Column()
  folder_id:string;

  @Column()
  is_free:string;

  @Column()
  status:number;
 
}
