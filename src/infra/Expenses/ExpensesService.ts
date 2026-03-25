import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Expense } from '../entities/expense';
import { SalaryPayment } from '../entities/salary-payment';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly expenseRepo: Repository<Expense>,

    @InjectRepository(SalaryPayment)
    private readonly salaryRepo: Repository<SalaryPayment>,
  ) {}

  async getPayments(
    type?: number,
    startDate?: string,
    endDate?: string,
  ) {
    const payments: any[] = [];

    const cleanStart = startDate?.replace(/["']/g, '').trim();
    const cleanEnd = endDate?.replace(/["']/g, '').trim();

    // =========================
    // 1️⃣ Expenses
    // =========================
    if (!type || type !== 8) {
      const qb = this.expenseRepo
        .createQueryBuilder('expense')
        .leftJoinAndSelect('expense.product', 'product')
        .leftJoinAndSelect('expense.router_trans', 'routerTrans');

      if (type && type !== 8) {
        qb.andWhere('expense.type = :type', { type });
      }

      if (cleanStart && cleanEnd) {
        qb.andWhere('expense.date BETWEEN :start AND :end', {
          start: cleanStart,
          end: cleanEnd,
        });
      } else if (cleanStart) {
        qb.andWhere('expense.date >= :start', { start: cleanStart });
      } else if (cleanEnd) {
        qb.andWhere('expense.date <= :end', { end: cleanEnd });
      }

      qb.orderBy('expense.date', 'ASC').addOrderBy('expense.id', 'ASC');

      const expenses = await qb.getMany();

      expenses.forEach(exp => {
        payments.push({
          id: exp.id,
          type: exp.type,
          quantity: exp.quantity ?? null,
          total_price: Number(exp.total_price) || 0,
          unit_price: exp.unit_price ?? null,
          date: exp.date ?? null,
          name:
            exp.product?.description ||
            exp.router_trans?.description ||
            exp.description ||
            null,
        });
      });
    }

    // =========================
    // 2️⃣ Salaries
    // =========================
    if (!type || type === 8) {
      const qb = this.salaryRepo
        .createQueryBuilder('salary')
        .leftJoinAndSelect('salary.employee', 'employee');

      if (cleanStart && cleanEnd) {
        qb.andWhere('salary.created_at BETWEEN :start AND :end', {
          start: cleanStart,
          end: cleanEnd,
        });
      } else if (cleanStart) {
        qb.andWhere('salary.created_at >= :start', { start: cleanStart });
      } else if (cleanEnd) {
        qb.andWhere('salary.created_at <= :end', { end: cleanEnd });
      }

      qb.orderBy('salary.created_at', 'ASC').addOrderBy('salary.id', 'ASC');

      const salaries = await qb.getMany();

      salaries.forEach(s => {
        payments.push({
          id: s.id,
          type: 8,
          quantity: null,
          total_price: Number(s.salary_amount) || 0,
          unit_price: null,
          date: s.created_at ?? null,
          name: s.employee?.name ?? null,
        });
      });
    }

    // =========================
    // 3️⃣ Sort
    // =========================
    payments.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );

    // =========================
    // 4️⃣ Total (جمع عادي)
    // =========================
    const totalPrice = payments.reduce(
      (sum, p) => sum + (p.total_price || 0),
      0,
    );

    return {
      totalPrice,
      count: payments.length,
      payments,
    };
  }
}