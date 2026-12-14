import { inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LocalStoragePort } from '../../../../core/ports/localStorage.port';
import { SessionLocalDataSource } from '../source/session-local.datasource';
import { AuthDbo } from './dbo/auth.dbo';
import { USER_KEY } from '../../../../core/config/constants/auth-dummyjson.constants';

export class SessionLocalDataSourceImp extends SessionLocalDataSource {
  private readonly storage = inject(LocalStoragePort);

  override get(): Observable<AuthDbo | null> {
    const session = this.storage.getItem<AuthDbo>(USER_KEY);
    return of(session?.accessToken ? session : null);
  }
  override save(session: AuthDbo): Observable<void> {
    this.storage.setItem(USER_KEY, session);
    return of(undefined);
  }
  override clear(): Observable<void> {
    this.storage.removeItem(USER_KEY);
    return of(undefined);
  }
}
