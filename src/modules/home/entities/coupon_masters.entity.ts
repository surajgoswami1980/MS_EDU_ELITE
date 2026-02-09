import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('coupon_masters')
export class CouponMasters {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    start: string;

    @Column()
    end: string;

    @Column()
    coupon_type: string;

    @Column()
    coupon_value: number;

    @Column()
    max_discount: number;

    @Column()
    status: string;

    @Column()
    max_usage: number;

    @Column()
    app_id: number;
}