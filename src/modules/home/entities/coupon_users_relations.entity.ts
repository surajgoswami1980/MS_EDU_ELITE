import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('coupon_users_relations')
export class CouponUsersRelations {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    user_id: number;

    @Column()
    coupon_id: number;

    @Column()
    app_id: number;
}