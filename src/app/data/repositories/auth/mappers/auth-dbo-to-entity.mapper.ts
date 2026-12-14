import { Injectable } from '@angular/core';
import { Mapper } from '../../../../core/interface/mapper';
import { AuthEntity } from '../../../../domain/entities/auth/auth.entity';
import { AuthDbo } from '../../../datasources/auth/local/dbo/auth.dbo';


@Injectable()
export class AuthDboToEntity extends Mapper<AuthDbo, AuthEntity> {
  override mapFrom(AuthDbo: AuthDbo): AuthEntity {
    return {
      id: AuthDbo.id,
      accessToken: AuthDbo.accessToken,
      refreshToken: AuthDbo.refreshToken,
    };
  }
  override mapTo(AuthEntity: AuthEntity): AuthDbo {
    return AuthEntity as AuthDbo;
  }
}
