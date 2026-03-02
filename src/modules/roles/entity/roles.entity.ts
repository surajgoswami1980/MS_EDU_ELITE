import { Entity, Column, PrimaryGeneratedColumn, ManyToMany, JoinTable } from 'typeorm';
import { Permission } from 'src/modules/permissions/entity/permissions.entity';
@Entity('roles')
export class Role {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	name: string;

	@Column({ default: 0 })
	school_id: number;

	@Column({ default: 1 })
	level: number;

	@ManyToMany(() => Permission)
	@JoinTable({ name: 'role_permissions' })
	permissions: Permission[];
}
