import { 
  Controller,
  Post,
  HttpCode,
  Body,
  Logger, 
  UsePipes} from '@nestjs/common';
import { AuthUserService } from './auth-user.service';
import { JoiValidationPipe } from 'src/lib/validation.pipe';
import { AuthLoginValidation } from 'lib/validations';
import { AuthLoginDto } from 'lib/types/dtos/AuthUser.interface';
import { OsNetHttpError } from 'src/lib/errors/http-errors';



@Controller('users')
export class AuthUserController {
  constructor(
    private readonly authUserService: AuthUserService,
  ) {}

  @Post('auth')
  @UsePipes(new JoiValidationPipe(AuthLoginValidation))
  @HttpCode(201)
  async login(
    @Body()authLoginDto: AuthLoginDto
  ) {
    try {

        const loginDetails = await this.authUserService.login(authLoginDto);
        return {loginDetails : loginDetails}
       
    } catch (e) {
        Logger.error(`Failed to login - ${e}`);
       OsNetHttpError.throwHttpErrorFromOsNet(e);
    }
  }

}