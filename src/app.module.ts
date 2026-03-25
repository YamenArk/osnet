import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InfraModule } from './infra/infra.module';
import { ConfigService } from './infra/config.service';
import { getTypeOrmConfig } from './infra/typeorm.config';
import { AuthUserModule } from './auth-user/auth-user.module';

@Module({
  imports: [
    InfraModule,

    TypeOrmModule.forRootAsync({
      imports: [InfraModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        getTypeOrmConfig(configService),
    }),
    AuthUserModule,
  ],
})
export class AppModule {}
