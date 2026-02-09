import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'feature_flags' })
export class FeatureFlag {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  key_name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: 1 })
  status: number;

  @Column({ default: 0 })
  created_at: number;

  @Column({ default: 0 })
  updated_at: number;
}
