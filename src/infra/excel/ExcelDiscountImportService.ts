import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import * as XLSX from 'xlsx';
import { Expense } from '../entities/expense';
import { ExpenseType } from 'shared/types/models/Enums/expense-type';

interface ExcelDiscountRow {
  date: string;
  price: string | number; // ممكن يكون "50,000" أو رقم
}

@Injectable()
export class ExcelDiscountImportService {
  constructor(
    private readonly expenseRepo: Repository<Expense>,
  ) {}

  // تحويل التاريخ من DD-MM-YYYY لــ Date
  private parseExcelDate(dateStr: string): Date {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  // تحويل السعر لنمبر وإزالة الفواصل
  private parsePrice(price: string | number): number {
    if (typeof price === 'number') return price;
    return Number(String(price).replace(/,/g, '').trim());
  }

  // الدالة الرئيسية لاستيراد Excel
  async importDiscountExcel(filePath: string) {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const rows = XLSX.utils.sheet_to_json<ExcelDiscountRow>(sheet);
    const expensesToSave: Expense[] = [];

    for (const row of rows) {
      if (!row.date || !row.price) continue; // تجاهل الصفوف الفارغة

      const expense = this.expenseRepo.create({
        type: 9, // حسومات
        description: 'حسومات',
        quantity: null,
        total_price: this.parsePrice(row.price),
        unit_price: null,
        date: this.parseExcelDate(row.date),
        product: null,
        router_trans: null,
      });

      expensesToSave.push(expense);
    }

    if (expensesToSave.length === 0) {
      return { message: 'No valid discounts found to import' };
    }

    try {
      // حفظ كل الصفوف دفعة واحدة لتجنب التعليق
      await this.expenseRepo.save(expensesToSave);
      console.log(`✅ Imported ${expensesToSave.length} discounts successfully`);
    } catch (err) {
      console.error('❌ Error saving discounts:', err);
      throw err;
    }

    return { message: `${expensesToSave.length} discounts imported successfully` };
  }
}