import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'course_comp_off_relations' })
export class CourseComOffRelations {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  course_id: string;

  @Column()
  compoff_course_id:string;

  @Column()
  validity:string;  
}
