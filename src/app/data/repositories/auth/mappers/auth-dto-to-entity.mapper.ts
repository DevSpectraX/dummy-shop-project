import { Injectable } from '@angular/core';
import { Mapper } from '../../../../core/interface/mapper';
import { AuthEntity } from '../../../../domain/entities/auth/auth.entity';
import { AuthDto } from '../../../datasources/auth/remote/dto/auth.dto';

@Injectable()
export class AuthDtoToEntity extends Mapper<AuthDto, AuthEntity> {
  override mapFrom(AuthDto: AuthDto): AuthEntity {
    return {
      id: AuthDto.id,
      accessToken: AuthDto.accessToken,
      refreshToken: AuthDto.refreshToken,
    };
  }
  override mapTo(session: AuthEntity): AuthDto {
    throw new Error('AuthDtoToEntity.mapTo no está soportad');
  }
}
