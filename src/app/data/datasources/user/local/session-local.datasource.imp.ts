import { inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { USER_KEY } from '../../../../core/config/constants/auth-dummyjson.constants';
import { LocalStoragePort } from '../../../../core/ports/localStorage.port';
import { UserLocalDataSource } from '../source/user-local.datasource';
import { UserDbo } from './dbo/user.dbo';

export class UserLocalDataSourceImp extends UserLocalDataSource {
  private readonly storage = inject(LocalStoragePort);

  override getMe(): Observable<UserDbo | null >{
    const user = this.storage.getItem<UserDbo>(USER_KEY);
    if (!user) {
      return of(null);
    }
    return of(user);
  }
}
