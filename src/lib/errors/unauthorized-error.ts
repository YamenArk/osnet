import { OsNetError } from './index';

export class UnauthorizedError extends OsNetError {
  constructor() {
    super('Invalid credentials');
  }
}