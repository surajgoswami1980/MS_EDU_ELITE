import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { UserORM } from '../../auth/entities/user.entity';


@Entity('reviews')
export class Reviews {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  app_id: string;

  @Column()
  user_id: string;

  @Column()
  target_type: string;

  @Column()
  target_id: string;

  @Column()
  rating: number;

  @Column()
  review: string;

  @Column()
  status:string;

  @Column()
  created_at: number;

  @Column()
  updated_at: number;

  @ManyToOne(() => UserORM)
  @JoinColumn({ name: 'user_id'})
  userdetails: UserORM;
}
