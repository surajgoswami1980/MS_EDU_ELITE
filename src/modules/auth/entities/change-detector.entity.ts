import { Entity, PrimaryGeneratedColumn, Column, Double } from 'typeorm';

@Entity('change_detectors')
export class ChangeDetector {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  home: string;

  @Column()
  splash: string;

  @Column()
  courses: string;

  @Column()
  app_id: string;
         
}