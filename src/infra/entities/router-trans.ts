import { DeviceType } from 'shared/types/models/Enums/device-type';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Index(['type'])
@Entity('router_trans')
export class RouterTrans {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'int',
  })
  type: DeviceType;

  @Column({ type: 'int', default: 0 })
  quantity: number;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  created_at: Date;
}
