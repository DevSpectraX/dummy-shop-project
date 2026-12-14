import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AuthEntity } from '../../../domain/entities/auth/auth.entity';
import { AuthRepository } from '../../../domain/repositories/auth/auth.repository';
import { AuthRemoteDataSource } from '../../datasources/auth/source/auth-remote.datasource';
import { SessionLocalDataSource } from '../../datasources/auth/source/session-local.datasource';
import { AuthDtoToEntity } from './mappers/auth-dto-to-entity.mapper';

@Injectable()
export class AuthRepositoryImp extends AuthRepository {
  private readonly remote = inject(AuthRemoteDataSource);
  private readonly local = inject(SessionLocalDataSource);
  private readonly authDtoToEntityMapper = inject(AuthDtoToEntity);
  override login(username: string, password: string): Observable<AuthEntity> {
    return this.remote
      .login(username, password)
      .pipe(map((dto) => this.authDtoToEntityMapper.mapFrom(dto)));
  }
}
