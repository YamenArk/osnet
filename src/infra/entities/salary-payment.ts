import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Employee } from './employee';

@Entity('salary_payments')
export class SalaryPayment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  salary_amount: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  created_at: Date;

  @ManyToOne(() => Employee, (employee) => employee.salaryPayments)
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;
}
