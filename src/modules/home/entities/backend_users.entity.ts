import { Entity , Column,PrimaryGeneratedColumn } from "typeorm";
@Entity('backend_users')
export class BackendUsers{
    @PrimaryGeneratedColumn('increment')
    id:number

    @Column()
    name:string;

    @Column()
    profile_image:string;

    @Column()
    work_exp:string;

    @Column()
    about_user:string;

    @Column()
    app_id:string;
}