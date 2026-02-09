import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { CourseMaster } from './course.entity';

@Entity({ name: 'related_courses' })
export class RelatedCourses {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  course_id: string;

  @Column()
  related_course_id:string;

  @ManyToMany(() => CourseMaster, course => course.id)
  relatedCourses: CourseMaster[];
  
}
