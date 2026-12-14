import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LOGIN_URL } from '../../../../core/config/constants/auth-dummyjson.constants';
import { AuthRemoteDataSource } from '../source/auth-remote.datasource';
import { AuthDto } from './dto/auth.dto';

@Injectable({ providedIn: 'root' })
export class AuthRemoteDataSourceImp extends AuthRemoteDataSource {
  private readonly http = inject(HttpClient);

  override login(username: string, password: string): Observable<AuthDto> {
    return this.http.post<AuthDto>(LOGIN_URL, { username, password, expiresInMins: 1 });
  }
}
