import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../core/interface/use-case.interface';
import { AuthEntity } from '../../entities/auth/auth.entity';
import { SessionRepository } from '../../repositories/auth/session.repositoriy';

@Injectable()
export class SaveSessionUseCase implements UseCase<AuthEntity, void> {
  private readonly sessionRepository = inject(SessionRepository);

  execute(session: AuthEntity): Observable<void> {
    return this.sessionRepository.save(session);
  }
}

//TODO: Renombrar los session que hay en auth con auth y unificar los repositorios de auth
