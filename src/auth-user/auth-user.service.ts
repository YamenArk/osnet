import {Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { SqlUserRepository } from 'src/infra/repositories/auth-user-repository';
import { LoginUsecase } from './usecases/login.usecase';
import { AuthLoginDto } from 'lib/types/dtos/AuthUser.interface';


@Injectable()
export class AuthUserService {
    constructor(
        private readonly userRepository: SqlUserRepository,
        private jwtService : JwtService,
    ) {}

    async login(authLoginDto : AuthLoginDto) {

        const loginUsecase = new LoginUsecase(this.userRepository,this.jwtService);
        return loginUsecase.execute(authLoginDto)
      }
}