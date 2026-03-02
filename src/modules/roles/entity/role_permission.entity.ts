import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// role-permission.entity.ts
@Entity('role_permissions')
export class RolePermission {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	role_id: number;

	@Column()
	permission_id: number;
}
