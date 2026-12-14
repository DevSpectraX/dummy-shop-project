import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HomeState } from './home.state';

@Injectable()
export class HomeViewModel {
  protected readonly homeState = inject(HomeState);
  private readonly router = inject(Router);
  //private readonly validateSessionUseCase = inject(ValidateSessionUseCase);

  init(): void {
  //TODO: Validar la session


    /* 
    this.validateSessionUseCase.execute().subscribe({
      next: (validation) => {
        if (!validation) {
          console.log('Valor de Validacion: ', validation);
          this.router.navigate(['/login']);
        }
      },
    }); */
  }
}
