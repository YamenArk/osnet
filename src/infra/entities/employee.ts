import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { SalaryPayment } from './salary-payment';

@Entity('employees')
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  created_at: Date;

  @OneToMany(() => SalaryPayment, (payment) => payment.employee)
  salaryPayments: SalaryPayment[];
}
