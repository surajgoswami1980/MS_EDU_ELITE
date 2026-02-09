import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'cities' })
export class Cities {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  state_id: string;
   
  @Column()
  country_id: number;

  @Column()
  city_name: string;

  @Column({ select : false })
  status: number;
}
