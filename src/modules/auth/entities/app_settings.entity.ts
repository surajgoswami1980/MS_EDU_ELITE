import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'app_settings' })
export class AppSettings {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  app_id: string;

  @Column()
  app_name: string;

  @Column({ nullable: true })
  logo_url: string;

  @Column({ nullable: true })
  primary_color: string;

  @Column({ nullable: true })
  secondary_color: string;

  @Column({ default: 0 })
  splash_enabled: number;

  @Column({ nullable: true })
  splash_image_url: string;
  
  @Column({ nullable: true })
  splash_type: string;

  @Column({ default: 3000 })
  splash_duration: number;

  @Column({ default: 1 })
  status: number;

  @Column({ default: 1 })
  version: number;

  @Column({ default: 0 })
  created_at: number;

  @Column({ default: 0 })
  updated_at: number;
}
