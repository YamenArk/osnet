import { NestFactory } from '@nestjs/core';
import { config as dotenv } from 'dotenv';
import { Logger } from '@nestjs/common';

import { AppModule } from './app.module';
import { ExcelImportService } from './infra/ExcelImportService ';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './infra/entities/user';
import { Invoice } from './infra/entities/invoice';
import { Package } from './infra/entities/package';
import * as path from 'path';
import { ExcelEmpImportService } from './infra/excel/ExcelEmpImportService';
import { Employee } from './infra/entities/employee';
import { SalaryPayment } from './infra/entities/salary-payment';
import { RouterTrans } from './infra/entities/router-trans';
import { Product } from './infra/entities/product';
import { Expense } from './infra/entities/expense';
import { ExcelExpenseImportService } from './infra/excel/ExcelExpencesImportService';
import { ExcelDiscountImportService } from './infra/excel/ExcelDiscountImportService';

dotenv();

async function bootstrap() {
  console.log('APP STARTED');
  const app = await NestFactory.create(AppModule);

  // ============================
  // 1️⃣ استدعاء خدمة
  // ExcelImportService;
  // const userRepo = app.get(getRepositoryToken(User));
  // const invoiceRepo = app.get(getRepositoryToken(Invoice));
  // const packageRepo = app.get(getRepositoryToken(Package));

  // const excelService = new ExcelImportService(
  //   userRepo,
  //   invoiceRepo,
  //   packageRepo,
  // );

  // // 2️⃣ اعطيه مسار الملف
  // try {
  //   const filePath = path.resolve('./excel/osnet.xlsx'); // يحول المسار لمسار كامل
  //   const result = await excelService.importExcel(filePath); // ضع الملف بنفس مجلد المشروع
  //   // console.log(result);
  // } catch (err) {
  //   console.error('Error importing Excel:', err);
  // }
  // ============================

  // ============================
  // // 1️⃣ استدعاء خدمة
  // ExcelEmpImportService;
  // const employeeRepo = app.get(getRepositoryToken(Employee));
  // const salaryPaymentRepo = app.get(getRepositoryToken(SalaryPayment));

  // const excelService = new ExcelEmpImportService(
  //   employeeRepo,
  //   salaryPaymentRepo,
  // );

  // // 2️⃣ اعطيه مسار الملف
  // try {
  //   const filePath = path.resolve('./excel/emp.xlsx'); // يحول المسار لمسار كامل
  //   await excelService.importEmpExcel(filePath); // ضع الملف بنفس مجلد المشروع
  // } catch (err) {
  //   console.error('Error importing Excel:', err);
  // }
  // ============================














  //       =================================== expences ============================
   // 1️⃣ استدعاء الريبو الخاصة بالكيانات المطلوبة

  // const expenseRepo = app.get(getRepositoryToken(Expense));
  // const productRepo = app.get(getRepositoryToken(Product));
  // const routerTransRepo = app.get(getRepositoryToken(RouterTrans));

  // // 2️⃣ إنشاء خدمة ExcelImportService
  // const excelService = new ExcelExpenseImportService(expenseRepo, productRepo, routerTransRepo);

  // // 3️⃣ مسار الملف
  // try {
  //   const filePath = path.resolve('./excel/expense1.xlsx'); // ضع الملف داخل مجلد المشروع
  //   const result = await excelService.importExcel(filePath);
  //   console.log(result.message); // يعرض عدد المصاريف المستوردة
  // } catch (err) {
  //   console.error('Error importing Excel:', err);
  // }


  //  const excelService = new ExcelDiscountImportService(expenseRepo);

  // try {
  //   const filePath = path.resolve('./excel/discount.xlsx'); // ضع الملف داخل مجلد المشروع
  //   console.log("=============");

  //   const result = await excelService.importDiscountExcel(filePath);
  //   console.log(result.message);
  // } catch (err) {
  //   console.error('Error importing Excel:', err);
  // }






  const port = process.env.PORT || 3000;
  await app.listen(3000);
  Logger.log(`🚀 Application is running on: http://localhost:${port}`);
}
bootstrap();
