import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'folder_masters' })
export class FolderMaster {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  app_id: string;

  @Column()
  title: string;

  @Column()
  is_deleted:number;
 
}
