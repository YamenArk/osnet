import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigService {
  getDatabaseNameString(): string {
    return process.env.DATABASE_NAME;
  }

  getDatabaseHostString(): string {
    return process.env.DATABASE_HOST;
  }

  getDatabaseUserString(): string {
    return process.env.DATABASE_USER;
  }

  getDatabasePasswordString(): string {
    return process.env.DATABASE_PASSWORD;
  }

  getDatabasePort(): number {
    return parseInt(process.env.DATABASE_PORT, 10) || 3000;
  }

  getDatabaseType(): 'mysql' | 'postgres' | 'sqlite' | 'aurora-mysql' {
    return (
      (process.env.TYPE as 'mysql' | 'postgres' | 'sqlite' | 'aurora-mysql') ||
      'mysql'
    );
  }
}
