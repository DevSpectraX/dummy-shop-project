import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SessionRepository } from '../../../domain/repositories/auth/session.repositoriy';
import { SessionLocalDataSource } from '../../datasources/auth/source/session-local.datasource';
import { AuthEntity } from '../../../domain/entities/auth/auth.entity';

export class SessionRepositoryImp extends SessionRepository {
  private readonly local = inject(SessionLocalDataSource);

  override get(): Observable<AuthEntity | null> {
    return this.local.get();
  }
  override save(session: AuthEntity): Observable<void> {
    return this.local.save(session);
  }
  override clear(): Observable<void> {
    return this.local.clear();
  }
}
