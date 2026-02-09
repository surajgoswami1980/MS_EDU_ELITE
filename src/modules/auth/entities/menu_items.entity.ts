import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'menu_items' })
export class MenuItem {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  app_id: string;

  @Column()
  type: 'bottom' | 'sidebar';

  @Column()
  label: string;

  @Column({ nullable: true })
  icon: string;

  @Column({ nullable: true })
  route: string;

  @Column({ default: 0 })
  position: number;

  @Column({ default: 1 })
  status: number;

  @Column({ default: 0 })
  created_at: number;

  @Column({ default: 0 })
  updated_at: number;
}
