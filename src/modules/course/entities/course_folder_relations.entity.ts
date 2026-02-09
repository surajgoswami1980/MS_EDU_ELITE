import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'course_folder_relations' })
export class CourseFolderRelations {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  course_id: string;

  @Column()
  folder_id:string;

  @Column()
  is_paid:string;

  @Column()
  status:number;
 
}
