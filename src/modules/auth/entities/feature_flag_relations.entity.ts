import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'feature_flag_relations' })
export class FeatureFlagRelations {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  feature_id: number;

  @Column()
  app_id: number;

  @Column()
  is_enable: number;
}
