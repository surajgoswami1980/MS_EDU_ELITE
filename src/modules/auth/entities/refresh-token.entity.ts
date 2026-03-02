import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, Index } from 'typeorm';
import { User } from './user.entity';

@Entity('refresh_tokens')
export class RefreshToken {
	@PrimaryGeneratedColumn('uuid')
	id: string;

	@Column({ type: 'text' })
	token: string;

	@Index()
	@Column()
	userId: number;

	@ManyToOne(() => User, (user) => user.refreshTokens, {
		onDelete: 'CASCADE',
	})
	@JoinColumn({ name: 'userId' })
	user: User;

	@Column({ type: 'timestamp' })
	expiresAt: Date;

	@CreateDateColumn()
	createdAt: Date;
}
