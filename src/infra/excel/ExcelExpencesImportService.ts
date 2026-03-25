import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import * as XLSX from 'xlsx';
import { ExpenseType } from 'shared/types/models/Enums/expense-type';
import { Expense } from 'src/infra/entities/expense';
import { Product } from 'src/infra/entities/product';
import { RouterTrans } from 'src/infra/entities/router-trans';

interface ExcelRow {
  type: number;
  id?: number;
  description?: string;
  quantity?: number;
  unit_price?: number;
  total_price?: number;
  date: string;
}

@Injectable()
export class ExcelExpenseImportService {
  constructor(
    private readonly expenseRepo: Repository<Expense>,
    private readonly productRepo: Repository<Product>,
    private readonly routerTransRepo: Repository<RouterTrans>,
  ) {}

  private parseExcelDate(dateStr: string): Date {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  async importExcel(filePath: string) {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json<ExcelRow>(sheet);

    const expensesToSave: Expense[] = [];

    for (const row of data) {
      const expense = new Expense();

      expense.type = row.type;
      expense.description = row.description ?? '';

      expense.quantity = row.quantity ?? null;


        if (row.quantity) {
    // عندنا quantity → نحسب unit_price و total_price
    expense.unit_price = row.unit_price ?? 0;
    expense.total_price =
      row.total_price ?? (expense.unit_price * expense.quantity);
  } else {
    // ما فيه quantity → كل القيمة تروح على total_price مباشرة
    expense.unit_price = null;
    expense.total_price = row.total_price ?? row.unit_price ?? 0;
  }

      expense.date = this.parseExcelDate(row.date);

      // الربط حسب النوع
      if (row.type === ExpenseType.FIXED_ASSETS && row.id) {
        // type 1 → ربط مع product
        const product = await this.productRepo.findOne({ where: { id: row.id } });
        expense.product = product ?? null;
        expense.router_trans = null;
      } else if (row.type === ExpenseType.INVENTORY && row.id) {
        // type 2 → ربط مع router_trans
        const routerTrans = await this.routerTransRepo.findOne({
          where: { id: row.id },
        });
        expense.router_trans = routerTrans ?? null;
        expense.product = null;
      } else {
        // type 3-7 → مصاريف عامة
        expense.product = null;
        expense.router_trans = null;
      }

      expensesToSave.push(expense);
    }

    await this.expenseRepo.save(expensesToSave);

    return { message: `Imported ${expensesToSave.length} expenses successfully.` };
  }
}