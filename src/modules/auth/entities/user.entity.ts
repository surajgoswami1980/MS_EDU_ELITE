import { Entity, PrimaryGeneratedColumn, Column} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';


@Entity('users')
export class UserORM {
  @PrimaryGeneratedColumn()
  id: any;

  @ApiProperty({ example: 'john.doe@example.com', description: 'User email address' })
  @Column()
  name: string;

  @ApiProperty({ example: 'john.doe@example.com', description: 'User email address' })
  @Column({ unique: true })
  email: string;

  @ApiProperty({ example: '1234567890', description: 'User mobile number' })
  @Column({ unique: true })
  mobile: string;

  @Column()
  password: string;

  @Column()
  c_code: string;

  @Column()
  device_token: string;

  @Column()
  created_by: number;

  @Column()
  user_type: number;

  @Column({ type: 'bigint', nullable: true })
  created_at: number;

  @Column({ type: 'bigint', nullable: true })
  updated_at: number;

  @Column()
  app_id: string;

}