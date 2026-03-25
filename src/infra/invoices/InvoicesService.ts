// import { Injectable } from '@nestjs/common';
// import { Repository } from 'typeorm';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Invoice } from '../entities/invoice';

// @Injectable()
// export class InvoicesService {
//   constructor(
//     @InjectRepository(Invoice)
//     private readonly invoiceRepo: Repository<Invoice>,
//   ) {}
//   async getInvoices(
//   type?: number,
//   date?: string,       // 'YYYY-MM-DD'
//   month?: string,      // 'YYYY-MM'
// ) {
//   const qb = this.invoiceRepo.createQueryBuilder('invoice')
//     .leftJoinAndSelect('invoice.user', 'user');

//   if (type) qb.andWhere('invoice.type = :type', { type });
  
//   // فلتر على يوم محدد
//   if (date) {
//     const cleanDate = date.replace(/["']/g, '').trim(); // شيل أي " أو '
//     qb.andWhere('invoice.date = :date', { date: cleanDate });
//   }

// if (month) {
//   // شيل أي اقتباسات أو فراغات
//   const cleanMonth = month.replace(/["']/g, '').trim(); // يزيل " أو '
//   const [yearStr, monthStr] = cleanMonth.split('-');

//   const year = Number(yearStr);
//   const mon = Number(monthStr);


//   if (!isNaN(year) && !isNaN(mon)) {
//     qb.andWhere('YEAR(invoice.date) = :year AND MONTH(invoice.date) = :month', {
//       year,
//       month: mon,
//     });
//   }
// }

//  // ترتيب حسب التاريخ تصاعدياً
//   qb.orderBy('invoice.date', 'ASC');


//   // if (month) qb.andWhere("DATE_FORMAT(invoice.date, '%Y-%m') = :month", { month });

//   const invoices = await qb.getMany();

//   return invoices.map(inv => ({
//     id : inv.id,
//     price: Number(inv.price),
//     date: inv.date,
//     userName: inv.user.name, // الاسم بس
//   }));
// }

// // إجمالي price منسق
// async getInvoicesSumFormatted(
//   type?: number,
//   date?: string,
//   month?: string,
// ): Promise<string> {
//   const sum = await this.getInvoicesSum(type, date, month);
//   return new Intl.NumberFormat('en-US').format(sum); // الفواصل
// }

//   // إذا بدك إجمالي price
//   async getInvoicesSum(
//     type?: number,
//     date?: string,
//     month?: string,
//   ): Promise<number> {
//     const qb = this.invoiceRepo.createQueryBuilder('invoice')
//       .select('SUM(invoice.price)', 'total');

//     if (type) {
//       qb.andWhere('invoice.type = :type', { type });
//     }


//        if (date) {
//         const cleanDate = date.replace(/["']/g, '').trim();
//         qb.andWhere('invoice.date = :date', { date: cleanDate });
//       }



//   if (month) {
//   // شيل أي اقتباسات أو فراغات
//   const cleanMonth = month.replace(/["']/g, '').trim(); // يزيل " أو '
//   const [yearStr, monthStr] = cleanMonth.split('-');

//   const year = Number(yearStr);
//   const mon = Number(monthStr);


//   if (!isNaN(year) && !isNaN(mon)) {
//     qb.andWhere('YEAR(invoice.date) = :year AND MONTH(invoice.date) = :month', {
//       year,
//       month: mon,
//     });
//   }
// }

//     const result = await qb.getRawOne();
//     return Number(result.total) || 0;
//   }
// }

import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Invoice } from '../entities/invoice';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepo: Repository<Invoice>,
  ) {}

  async getInvoices(
    type?: number,
    startDate?: string,
    endDate?: string,
  ) {
    const qb = this.invoiceRepo
      .createQueryBuilder('invoice')
      .leftJoinAndSelect('invoice.user', 'user');

    // فلترة حسب النوع
    if (type) {
      qb.andWhere('invoice.type = :type', { type });
    }

    // تنظيف التواريخ
    const cleanStart = startDate?.replace(/["']/g, '').trim();
    const cleanEnd = endDate?.replace(/["']/g, '').trim();

    // فلترة بين تاريخين
    if (cleanStart && cleanEnd) {
      qb.andWhere('invoice.date BETWEEN :start AND :end', {
        start: cleanStart,
        end: cleanEnd,
      });
    } else if (cleanStart) {
      qb.andWhere('invoice.date >= :start', { start: cleanStart });
    } else if (cleanEnd) {
      qb.andWhere('invoice.date <= :end', { end: cleanEnd });
    }

    qb.orderBy('invoice.date', 'ASC');

    // 🔥 المهم: نجيب كلشي مرة وحدة
    const [invoices, count] = await qb.getManyAndCount();

    // 🔥 حساب المجموع بدون query تاني
    const totalPrice = invoices.reduce(
      (sum, inv) => sum + Number(inv.price),
      0,
    );

    return {
      totalPrice,
      count,
      invoices: invoices.map((inv) => ({
        id: inv.id,
        price: Number(inv.price),
        date: inv.date,
        userName: inv.user.name,
      })),
    };
  }
}