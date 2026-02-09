import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';


@Entity('app_home_layouts')
export class AppHomeLayouts {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  type: number;

  @Column()
  app_id: string;

  @Column()
  layout_type: string;

  @Column()
  layout_title: string;

  @Column()
  position: number;

  @Column()
  status:string;

}
