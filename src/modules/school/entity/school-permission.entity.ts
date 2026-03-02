import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('school_allowed_permissions')
export class SchoolAllowedPermission {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	school_id: number;

	@Column()
	permission_id: number;
}
