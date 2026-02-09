import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'states' })
export class States {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  country_id: number;

  @Column()
  state_name: string;

  @Column({ select : false })
  status: number;
}
