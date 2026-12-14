import { Injectable } from '@angular/core';
import { Mapper } from '../../../../core/interface/mapper';
import { UserEntity } from '../../../../domain/entities/user/user.entity';
import { UserDbo } from '../../../datasources/user/local/dbo/user.dbo';

@Injectable()
export class UserDboToEntity extends Mapper<UserDbo, UserEntity> {
  override mapFrom(UserDbo: UserDbo): UserEntity {
    return {
      id: UserDbo.id,
      username: UserDbo.username,
      email: UserDbo.email,
      firstName: UserDbo.firstName,
      lastName: UserDbo.lastName,
      gender: UserDbo.gender,
      image: UserDbo.image,
    };
  }
  override mapTo(session: UserEntity): UserDbo {
    throw new Error('AuthDtoToEntity.mapTo no está soportada');
  }
}
