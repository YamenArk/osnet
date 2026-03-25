import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs'


import { AuthUserRepository, Usecase } from 'lib/types';
import { UserNotFoundError } from 'src/lib/errors/user-error';
import { UnauthorizedError } from 'src/lib/errors/unauthorized-error';
import { AuthLoginDto } from 'lib/types/dtos/AuthUser.interface';

export class LoginUsecase implements Usecase<AuthLoginDto, Promise<{ access_token: string }>> {
  constructor(
        private userRepository: AuthUserRepository,
        private jwtService : JwtService,
  ) {}

  async execute(authLoginDto: AuthLoginDto):  Promise<{ access_token: string }> {
    const user = await this.userRepository.getUserByUsername(authLoginDto.username);
    if (!user) {
      throw new UserNotFoundError(); 
    }
    // const isMatch = await this.isPasswordMatch(authLoginDto.password, user.password);
    // if (!isMatch) {
    if(user.password != authLoginDto.password){
      throw new UnauthorizedError();
    }

    const payload = {
    userId: user.id,
    };
    return {
    access_token: this.jwtService.sign(payload),
    };
  }
  
  private async isPasswordMatch(loginPassword,userPassword){
    return bcrypt.compare(loginPassword,userPassword); 
  }
}
