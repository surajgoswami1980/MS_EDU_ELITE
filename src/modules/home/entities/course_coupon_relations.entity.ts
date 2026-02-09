import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('course_coupon_relations')
export class CourseCouponRelations {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    course_id: number;

    @Column()
    coupon_id: number;

    @Column()
    app_id: number;
}