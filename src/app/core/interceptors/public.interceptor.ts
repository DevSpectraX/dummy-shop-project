import { HttpInterceptorFn } from '@angular/common/http';

export const publicInterceptor: HttpInterceptorFn = (req, next) => {
  
  console.log("Public Interceptor")
  
  return next(req);
};
