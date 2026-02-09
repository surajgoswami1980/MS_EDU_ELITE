import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'course_combo_relations' })
export class CourseComboRelations {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  course_id: string;

  @Column()
  combo_course_id:string;
  
}
