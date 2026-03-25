import { Controller, Get, Query } from '@nestjs/common';
import { ExpensesService } from './ExpensesService';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Get()
  async getExpenses(
    @Query('type') type?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const typeNumber = type ? Number(type) : undefined;

    return this.expensesService.getPayments(
      typeNumber,
      startDate,
      endDate,
    );
  }
}