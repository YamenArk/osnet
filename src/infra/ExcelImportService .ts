import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import * as XLSX from 'xlsx';
import { Invoice } from './entities/invoice';
import { User } from './entities/user';
import { Package } from './entities/package';
import { InvoiceType } from 'shared/types/models/Enums/invoice-type';

@Injectable()
export class ExcelImportService {
  constructor(
    private readonly userRepo: Repository<User>,
    private readonly invoiceRepo: Repository<Invoice>,
    private readonly packageRepo: Repository<Package>,
  ) {}

  // تحويل تاريخ Excel string → Date
  private parseExcelDate(dateStr: string): Date {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  async importExcel(filePath: string) {
    const workbook = XLSX.readFile(filePath);
    const sheetName1 = workbook.SheetNames.find((s) => s.includes('ورقة'))!;
    const sheet = workbook.Sheets[sheetName1];

    const data = XLSX.utils.sheet_to_json<ExcelRow>(sheet);

    const invoicesToSave: Invoice[] = [];

    for (const row of data) {
      // 1️⃣ اجلب أو أنشئ الـ User
      let user = await this.userRepo.findOne({
        where: { name: row.customer_name },
      });
      if (!user) {
        user = this.userRepo.create({ name: row.customer_name });
        user = await this.userRepo.save(user);
      }

      const invoiceDate = this.parseExcelDate(row.date);

      if (row.type == InvoiceType.MONTHLY_SUBSCRIPTION) {
        const pack = await this.packageRepo.findOne({
          where: { id: row.package_id },
        });

        if (!row.package_id) {
          console.warn(
            `Warning: User ${row.customer_name} has type ${row.type} but no package_id`,
          );
        } else {
          const monthlyInvoice = this.invoiceRepo.create({
            type: InvoiceType.MONTHLY_SUBSCRIPTION,
            price: pack.monthly_price,
            quantity: 1,
            date: invoiceDate,
            user,
          });
          invoicesToSave.push(monthlyInvoice);
        }
      } else {
        // 2️⃣ الفاتورة الرئيسية
        const invoice = await this.invoiceRepo.create({
          type: row.type,
          price: row.price,
          quantity: 1,
          date: invoiceDate,
          user,
        });
        invoicesToSave.push(invoice);

        // 3️⃣ إذا النوع 1 أو 2، أضف فاتورة اشتراك شهري (Type 3)
        if (
          row.type === InvoiceType.NEW_SUB_WITH_CABLE ||
          row.type === InvoiceType.NEW_SUB_WITH_CABLE_ROUTER
        ) {
          if (!row.package_id) {
            console.warn(
              `Warning: User ${row.customer_name} has type ${row.type} but no package_id`,
            );
          } else {
            const pack = await this.packageRepo.findOne({
              where: { id: row.package_id },
            });
            if (pack) {
              const monthlyInvoice = this.invoiceRepo.create({
                type: InvoiceType.MONTHLY_SUBSCRIPTION,
                price: pack.monthly_price,
                quantity: 1,
                date: invoiceDate,
                user,
              });
              invoicesToSave.push(monthlyInvoice);
            }
          }
        }
      }
    }

    // 4️⃣ حفظ جميع الفواتير مرة واحدة
    await this.invoiceRepo.save(invoicesToSave);

    return {
      message: `Imported ${invoicesToSave.length} invoices successfully.`,
    };
  }
}
