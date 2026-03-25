import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from './config.service';

export const getTypeOrmConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: configService.getDatabaseType(),
  host: configService.getDatabaseHostString(),
  port: configService.getDatabasePort(),
  username: configService.getDatabaseUserString(),
  password: configService.getDatabasePasswordString(),
  database: configService.getDatabaseNameString(),
  autoLoadEntities: true,
  synchronize: false,
  migrationsRun: false,
  dropSchema: false,
});
