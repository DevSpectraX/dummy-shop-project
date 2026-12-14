import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../core/interface/use-case.interface';
import { AuthEntity } from '../../entities/auth/auth.entity';
import { AuthRepository } from '../../repositories/auth/auth.repository';

@Injectable()
export class SaveSessionUseCase implements UseCase<AuthEntity, void> {
  private readonly sessionRepository = inject(AuthRepository);

  execute(session: AuthEntity): Observable<void> {
    return this.sessionRepository.save(session);
  }
}

