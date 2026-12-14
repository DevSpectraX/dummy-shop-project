import { Injectable } from '@angular/core';
import { Mapper } from '../../../../core/interface/mapper';
import { UserEntity } from '../../../../domain/entities/user/user.entity';
import { UserDto } from '../../../datasources/user/remote/dto/user.dto';

@Injectable()
export class UserDtoToEntity extends Mapper<UserDto, UserEntity> {
  override mapFrom(UserDto: UserDto): UserEntity {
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
  override mapTo(session: UserEntity): UserDto {
    throw new Error('AuthDtoToEntity.mapTo no está soportad');
  }
}
