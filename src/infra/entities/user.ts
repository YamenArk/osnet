import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Invoice } from './invoice';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  created_at: Date;

  @OneToMany(() => Invoice, (invoice) => invoice.user)
  invoices: Invoice[];
}
