import { OsNetError } from "./index";

export class UserNotFoundError extends OsNetError {
  constructor() {
    super('user not found');
  }
}
