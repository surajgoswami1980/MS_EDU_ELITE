import { Entity, PrimaryGeneratedColumn, Column, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from 'src/modules/roles/entity/roles.entity';
import { RefreshToken } from './refresh-token.entity';

@Entity('users')
export class User {
	@PrimaryGeneratedColumn()
	id: any;

	@Column()
	school_id: number;

	@ApiProperty({ example: 'john.doe@example.com', description: 'User email address' })
	@Column()
	name: string;

	@ApiProperty({ example: 'john.doe@example.com', description: 'User email address' })
	@Column({ unique: true })
	email: string;

	@ApiProperty({ example: '1234567890', description: 'User mobile number' })
	@Column()
	mobile: string;

	@Column()
	password: string;

	@Column()
	c_code: string;

	@Column()
	created_by: number;

	@Column()
	user_type: number;

	@ManyToOne(() => Role)
	@JoinColumn({ name: 'role_id' })
	role: Role;

	@Column({ default: true })
	is_active: boolean;
	@OneToMany(() => RefreshToken, (token) => token.user)
	refreshTokens: RefreshToken[];

	@Column({ type: 'bigint', nullable: true })
	created_at: number;

	@Column({ type: 'bigint', nullable: true })
	updated_at: number;
}
