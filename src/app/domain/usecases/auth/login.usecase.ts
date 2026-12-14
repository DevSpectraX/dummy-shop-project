import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../core/interface/use-case.interface';
import { AuthEntity } from '../../entities/auth/auth.entity';
import { AuthRepository } from '../../repositories/auth/auth.repository';

@Injectable()
export class LoginUseCase implements UseCase<{}, AuthEntity> {
  private readonly authRepository = inject(AuthRepository);

  execute(params: { username: string; password: string }): Observable<AuthEntity> {
    return this.authRepository.login(params.username.trim(), params.password);
  }
}
