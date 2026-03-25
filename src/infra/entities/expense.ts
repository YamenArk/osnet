import { ExpenseType } from 'shared/types/models/Enums/expense-type';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Product } from './product';
import { RouterTrans } from './router-trans';

@Index(['date'])
@Index(['product'])
@Entity('expenses')
export class Expense {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'int',
  })
  type: ExpenseType;

  @ManyToOne(() => Product, { nullable: true })
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @ManyToOne(() => RouterTrans, { nullable: true })
  @JoinColumn({ name: 'router_trans_id' })
  router_trans: RouterTrans;

  @Column()
  description: string;

  @Column({
    type: 'int',
    nullable: true,
  })
  quantity: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  total_price: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  unit_price: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  date: Date;
}
