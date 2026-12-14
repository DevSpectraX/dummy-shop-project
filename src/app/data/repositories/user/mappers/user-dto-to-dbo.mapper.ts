import { Injectable } from '@angular/core';
import { Mapper } from '../../../../core/interface/mapper';
import { UserDbo } from '../../../datasources/user/local/dbo/user.dbo';
import { UserDto } from '../../../datasources/user/remote/dto/user.dto';

@Injectable()
export class UserDtoToDbo extends Mapper<UserDto, UserDbo> {
  override mapFrom(UserDto: UserDto): UserDbo {
    return {
      id: UserDto.id,
      username: UserDto.username,
      email: UserDto.email,
      firstName: UserDto.firstName,
      lastName: UserDto.lastName,
      gender: UserDto.gender,
      image: UserDto.image,
    };
  }
  override mapTo(session: UserDbo): UserDto {
    throw new Error('AuthDtoToEntity.mapTo no está soportada');
  }
}
