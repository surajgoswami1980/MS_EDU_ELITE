import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Entity('application_details')
export class ApplicationDetails {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  app_id: string;

  @Column()
  term_and_policy: string;

  @Column()
  privacy_policy: string;

  @Column()
  payment_privacy: string;

  @Column()
  form_json: string;

  @Column()
  social_links:string;

  @Column()
  created_at: string;

  @Column()
  updated_at: string;
}
