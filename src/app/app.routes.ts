import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guards';
import { publicGuard } from './core/guards/public.guards';
import { privateInterceptor } from './core/interceptors/private.interceptor';
import { publicInterceptor } from './core/interceptors/public.interceptor';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    component: Login,
    canActivate: [publicGuard],
    providers: [provideHttpClient(withInterceptors([publicInterceptor]))],
  },
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard],
    providers: [provideHttpClient(withInterceptors([privateInterceptor]))],
  },
];
