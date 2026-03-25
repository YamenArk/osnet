import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Invoice } from '../entities/invoice';
import { Expense } from '../entities/expense';
import { SalaryPayment } from '../entities/salary-payment';

@Injectable()
export class ProfitService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepo: Repository<Invoice>,

    @InjectRepository(Expense)
    private readonly expenseRepo: Repository<Expense>,

    @InjectRepository(SalaryPayment)
    private readonly salaryRepo: Repository<SalaryPayment>,
  ) {}

  async getProfit(startDate?: string, endDate?: string) {
    const cleanStart = startDate?.replace(/["']/g, '').trim();
    const cleanEnd = endDate?.replace(/["']/g, '').trim();

    // =========================
    // 1️⃣ Invoices Sum
    // =========================
    const invoiceQB = this.invoiceRepo
      .createQueryBuilder('invoice')
      .select('SUM(invoice.price)', 'total');

    if (cleanStart && cleanEnd) {
      invoiceQB.andWhere('invoice.date BETWEEN :start AND :end', {
        start: cleanStart,
        end: cleanEnd,
      });
    } else if (cleanStart) {
      invoiceQB.andWhere('invoice.date >= :start', { start: cleanStart });
    } else if (cleanEnd) {
      invoiceQB.andWhere('invoice.date <= :end', { end: cleanEnd });
    }

    const invoiceResult = await invoiceQB.getRawOne();
    const totalInvoices = Number(invoiceResult.total) || 0;

    // =========================
    // 2️⃣ Expenses Sum
    // =========================
    const expenseQB = this.expenseRepo
      .createQueryBuilder('expense')
      .select('SUM(expense.total_price)', 'total');

    if (cleanStart && cleanEnd) {
      expenseQB.andWhere('expense.date BETWEEN :start AND :end', {
        start: cleanStart,
        end: cleanEnd,
      });
    } else if (cleanStart) {
      expenseQB.andWhere('expense.date >= :start', { start: cleanStart });
    } else if (cleanEnd) {
      expenseQB.andWhere('expense.date <= :end', { end: cleanEnd });
    }

    const expenseResult = await expenseQB.getRawOne();
    const totalExpenses = Number(expenseResult.total) || 0;

    // =========================
    // 3️⃣ Salaries Sum
    // =========================
    const salaryQB = this.salaryRepo
      .createQueryBuilder('salary')
      .select('SUM(salary.salary_amount)', 'total');

    if (cleanStart && cleanEnd) {
      salaryQB.andWhere('salary.created_at BETWEEN :start AND :end', {
        start: cleanStart,
        end: cleanEnd,
      });
    } else if (cleanStart) {
      salaryQB.andWhere('salary.created_at >= :start', { start: cleanStart });
    } else if (cleanEnd) {
      salaryQB.andWhere('salary.created_at <= :end', { end: cleanEnd });
    }

    const salaryResult = await salaryQB.getRawOne();
    const totalSalaries = Number(salaryResult.total) || 0;

    // =========================
    // 4️⃣ Profit
    // =========================
    const profit = totalInvoices - (totalExpenses + totalSalaries);

    return {
      totalInvoices,
      totalExpenses,
      totalSalaries,
      profit,
    };
  }
}