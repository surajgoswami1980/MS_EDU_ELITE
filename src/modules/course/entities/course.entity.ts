import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'course_masters' })
export class CourseMaster {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  title: string;

  @Column()
  description:string;

  @Column({ nullable: true })
  info?:string;

  @Column()
  cat_type:string;

  @Column()
  thumbnail:string;

  
  @Column()
  mrp:number;
 
  @Column()
  offer_price:number;
    
  @Column()
  shipping_charge:number;

  @Column()
  course_type:number;

  
  @Column()
  tax_rate:string;

  @Column()
  faculties:string;

  @Column({select:false})
  is_deleted:number;

  @Column()
  duration_type:number;

  @Column()
  days:number;

  @Column()
  start_date:Date;

  @Column()
  end_date:Date;

  @Column()
  is_trending:number;
  
}
