import {
    InternalServerErrorException,
    NotFoundException,
    UnauthorizedException,
  } from '@nestjs/common';
  
import { OsNetError } from '.';
import { UserNotFoundError } from './user-error';
import { UnauthorizedError } from './unauthorized-error';
  
  export abstract class OsNetHttpError {
    static throwHttpErrorFromOsNet(error: OsNetError) {
      if (error instanceof UserNotFoundError) {
        throw new NotFoundException();
      }
      if (error instanceof UnauthorizedError) {
        throw new UnauthorizedException();
      }
      throw new InternalServerErrorException();
    }
  }
  