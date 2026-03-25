import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('packages')
export class Package {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  speed: number;

  @Column()
  monthly_price: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  created_at: Date;
}
