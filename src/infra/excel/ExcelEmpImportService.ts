import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import * as XLSX from 'xlsx';
import { Employee } from '../entities/employee';
import { SalaryPayment } from '../entities/salary-payment';

interface ExcelEmpRow {
  name: string;
  salary_amount: number;
  date: string;
}

@Injectable()
export class ExcelEmpImportService {
  constructor(
    private readonly employeeRepo: Repository<Employee>,
    private readonly salaryRepo: Repository<SalaryPayment>,
  ) {}

  private parseExcelDate(dateStr: string): Date {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  async importEmpExcel(filePath: string) {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const rows = XLSX.utils.sheet_to_json<ExcelEmpRow>(sheet);

    const paymentsToSave: SalaryPayment[] = [];

    for (const row of rows) {
      // 1️⃣ ابحث عن الموظف
      let employee = await this.employeeRepo.findOne({
        where: { name: row.name },
      });

      // 2️⃣ إذا غير موجود أنشئه
      if (!employee) {
        employee = this.employeeRepo.create({
          name: row.name,
        });

        employee = await this.employeeRepo.save(employee);
      }

      const paymentDate = this.parseExcelDate(row.date);

      // 3️⃣ إنشاء دفع الراتب
      const payment = this.salaryRepo.create({
        employee,
        salary_amount: row.salary_amount,
        created_at: paymentDate,
      });

      paymentsToSave.push(payment);
    }

    // 4️⃣ حفظ الكل دفعة واحدة
    await this.salaryRepo.save(paymentsToSave);

    return {};
  }
}
