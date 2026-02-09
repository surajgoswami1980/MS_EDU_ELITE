import { Entity , Column,PrimaryGeneratedColumn } from "typeorm";
@Entity('banner_masters')
export class BannerMaster{
    @PrimaryGeneratedColumn('increment')
    id:number

    @Column()
    title:string;

    @Column()
    app_id:string;

    @Column()
    image_url:string;

    @Column()
    type:number;

    @Column()
    action_item_type:number;

    @Column()
    action_item_id:number
}