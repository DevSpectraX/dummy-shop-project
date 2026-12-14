import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserRemoteDataSource } from '../source/user-remote.datasource';
import { UserDto } from './dto/user.dto';
import { USER_URL } from '../../../../core/config/constants/auth-dummyjson.constants';

@Injectable({ providedIn: 'root' })
export class UserRemoteDataSourceImp extends UserRemoteDataSource {
  private readonly http = inject(HttpClient);

  override getMe(): Observable<UserDto> {
    return this.http.post<UserDto>(USER_URL, {});
  }
}
