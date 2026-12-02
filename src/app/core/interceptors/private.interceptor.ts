import { HttpInterceptorFn } from '@angular/common/http';
import { KEY_TOKEN } from '../config/constants/auth-dummyjson.constants';

export const privateInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Private Interceptor');

  const token = localStorage.getItem(KEY_TOKEN);
  if (!token) {
    return next(req);
  }

  const authRequest = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  return next(authRequest);
};
