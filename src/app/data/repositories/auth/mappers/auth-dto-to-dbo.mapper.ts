import { Injectable } from '@angular/core';
import { Mapper } from '../../../../core/interface/mapper';
import { AuthDbo } from '../../../datasources/auth/local/dbo/auth.dbo';
import { AuthDto } from '../../../datasources/auth/remote/dto/auth.dto';

@Injectable()
export class AuthDtoToDbo extends Mapper<AuthDto, AuthDbo> {
  override mapFrom(AuthDto: AuthDto): AuthDbo {
    return {
      id: AuthDto.id,
      accessToken: AuthDto.accessToken,
      refreshToken: AuthDto.refreshToken,
    };
  }
  override mapTo(AuthDbo: AuthDbo): AuthDto {
    return AuthDbo as AuthDto;
  }
}
