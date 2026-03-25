import { ProductType } from 'shared/types/models/Enums/product-type';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Index(['type'])
@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  description: string;

  @Column({
    type: 'int',
  })
  type: ProductType;

  @Column({ type: 'int', default: 0 })
  in_stock: number;

  // الكمية المركبة بالمواقع / الحارات
  @Column({ type: 'int', default: 0 })
  installed: number;

  @Column({ type: 'int', default: 0 })
  damaged: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  created_at: Date;
}
