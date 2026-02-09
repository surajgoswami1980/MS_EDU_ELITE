import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'course_faqs' })
export class Coursefaqs {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  course_id: string;

  @Column()
  question:string;

  @Column()
  answer:string;
  
}
