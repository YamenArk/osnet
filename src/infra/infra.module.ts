import { Module } from '@nestjs/common';
import { Location } from './entities/location';
import { Invoice } from './entities/invoice';
import { Expense } from './entities/expense';
import { Package } from './entities/package';
import { ProductMovement } from './entities/product-movement';
import { Product } from './entities/product';
import { RouterTrans } from './entities/router-trans';
import { User } from './entities/user';
import { Employee } from './entities/employee';
import { SalaryPayment } from './entities/salary-payment';
import { ConfigService } from './config.service';
import SqlProvider from './sql.provider';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvoicesController } from './invoices/controller';
import { InvoicesService } from './invoices/InvoicesService';
import { ExpensesController } from './Expenses/ExpensesController';
import { ExpensesService } from './Expenses/ExpensesService';
import { ProfitService } from './profit/ProfitService';
import { ProfitController } from './profit/ProfitController';
import { AuthUser } from './entities/AuthUser';
import { SqlUserRepository } from './repositories/auth-user-repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Expense,
      Invoice,
      Location,
      Package,
      ProductMovement,
      Product,
      RouterTrans,
      User,
      Employee,
      SalaryPayment,
      AuthUser
    ]),
  ],
  controllers: [InvoicesController, ExpensesController,ProfitController],
  providers: [ConfigService, InvoicesService,SqlProvider,ExpensesService,ProfitService,SqlUserRepository],
  exports: [ConfigService, SqlProvider,SqlUserRepository],
})
export class InfraModule {}
