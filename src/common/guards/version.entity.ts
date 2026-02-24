import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('version_control')
export class VersionControl {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	student_id: number;

	// @Column()
	// platform: number;

	// @Column()
	// current_version: string;

	// @Column()
	// min_version: string;

	// @Column()
	// force_update: number;

	@Column()
	status: number;

	@Column()
	created_at: number;

	@Column()
	updated_at: number;

	@Column()
	remarks: string;
}
