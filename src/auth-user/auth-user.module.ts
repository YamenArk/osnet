import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule,ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import { InfraModule } from 'src/infra/infra.module';
import { AuthUser } from 'src/infra/entities/AuthUser';
import { AuthUserService } from './auth-user.service';
import { AuthUserController } from './auth-user.controller';


@Module({
  imports: [
    TypeOrmModule.forFeature([
      AuthUser,
    ]),
    InfraModule,
    JwtModule.registerAsync({
        imports :[ConfigModule],
        useFactory :async () => ({
          secret : process.env.JWT_SECRET
          ,signOptions: { expiresIn: '1d' },
        }),
        inject : [ConfigService]
      }),
  ], 
  providers: [
    AuthUserService,
  ],
  controllers: [AuthUserController]
})
export class AuthUserModule {}