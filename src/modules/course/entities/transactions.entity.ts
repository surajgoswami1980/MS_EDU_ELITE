import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'transactions' })
export class Transactions {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({select:false})
  app_id: string;

  @Column()
  name: string;

  @Column()
  user_id: string;

  @Column()
  email:string;

  @Column()
  item_type:string;

  @Column()
  item_id:string;
 
  @Column()
  item_name:string;
    
  @Column()
  payment_mode:string;

  @Column()
  pay_via:string;

  @Column()
  pre_transaction_id:string;

  @Column()
  post_transaction_id :string;

  @Column()
  item_price:string;

  @Column()
  tax:string;

  
  @Column()
  delivery_charge:string;  
  
  @Column()
  sale_amount:string;

  @Column()
  transaction_status:string;

  @Column()
  transaction_via:string;

  @Column()
  created_at:number;

  @Column()
  valid_from :number;

  @Column()
  valid_to : number;
  
  @Column()
  extend_seconds :number;
  
}
