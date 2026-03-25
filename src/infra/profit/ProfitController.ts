import { Controller, Get, Query } from '@nestjs/common';
import { ProfitService } from './ProfitService';

@Controller('profit')
export class ProfitController {
  constructor(private readonly profitService: ProfitService) {}

  @Get()
  async getProfit(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.profitService.getProfit(startDate, endDate);
  }
}