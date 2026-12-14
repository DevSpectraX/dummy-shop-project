import { inject, Injectable } from '@angular/core';
import { map, Observable, of, switchMap, tap } from 'rxjs';
import { USER_KEY } from '../../../core/config/constants/auth-dummyjson.constants';
import { LocalStoragePort } from '../../../core/ports/localStorage.port';
import { UserEntity } from '../../../domain/entities/user/user.entity';
import { UserRepository } from '../../../domain/repositories/user/user.repository';
import { UserLocalDataSourceImp } from '../../datasources/user/local/session-local.datasource.imp';
import { UserRemoteDataSourceImp } from '../../datasources/user/remote/user-remote.datasource.imp';
import { UserDboToEntity } from './mappers/user-dbo-to-entity.mapper';
import { UserDtoToDbo } from './mappers/user-dto-to-dbo.mapper';
import { UserDtoToEntity } from './mappers/user-dto-to-entity.mapper';

@Injectable()
export class UserRepositoryImp extends UserRepository {
  private readonly userDtoToEntity = inject(UserDtoToEntity);
  private readonly userDtoToDbo = inject(UserDtoToDbo);
  private readonly userDboToEntity = inject(UserDboToEntity);
  private readonly localDataSourceImp = inject(UserLocalDataSourceImp);
  private readonly remoteDataSourceImp = inject(UserRemoteDataSourceImp);
  private readonly storage = inject(LocalStoragePort);

  override getMe(): Observable<UserEntity> {
    return this.localDataSourceImp.getMe().pipe(
      switchMap((cached) =>
        cached
          ? of(this.userDboToEntity.mapFrom(cached))
          : this.remoteDataSourceImp.getMe().pipe(
              map((dto) => this.userDtoToDbo.mapFrom(dto)),
              tap((user) => this.storage.setItem(USER_KEY, user)),
            ),
      ),
    );
  }
}
