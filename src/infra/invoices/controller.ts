// import { Controller, Get, Query } from '@nestjs/common';
// import { InvoicesService } from './InvoicesService';

// @Controller('invoices')
// export class InvoicesController {
//   constructor(private readonly invoicesService: InvoicesService) {}


//   @Get()
// async getInvoices(
//   @Query('type') type?: number,
//   @Query('date') date?: string,
//   @Query('month') month?: string,
// ) {
//   const invoices = await this.invoicesService.getInvoices(type, date, month);
//   const totalPrice = await this.invoicesService.getInvoicesSum(type, date, month);



//   return {
//     totalPrice: totalPrice,
//     count: invoices.length,
//    invoices: invoices.map(inv => ({
//       ...inv,
//       price: inv.price,
//         })),
//   };
// }


// }

import { Controller, Get, Query } from '@nestjs/common';
import { InvoicesService } from './InvoicesService';

@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Get()
  async getInvoices(
    @Query('type') type?: number,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.invoicesService.getInvoices(type, startDate, endDate);
  }
}