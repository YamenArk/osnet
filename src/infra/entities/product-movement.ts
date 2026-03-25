import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Product } from './product';
import { Location } from './location';

@Entity('product_movements')
export class ProductMovement {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Product)
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @ManyToOne(() => Location)
  @JoinColumn({ name: 'from_location_id' })
  from_location: Location;

  @ManyToOne(() => Location)
  @JoinColumn({ name: 'to_location_id' })
  to_location: Location;

  @Column()
  quantity: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  created_at: Date;
}
