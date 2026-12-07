import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../auth/services/authservice';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  if(req.url.includes('job')||req.url.includes('jobprovider')||req.url.includes('jobseeker')||req.url.includes('message')||req.url.includes('jobapplicant')||req.url.includes('notification')){
  req = req.clone({
    setHeaders:{
      Authorization: `Bearer ${authService.getToken()}`
    }
  })
}
  return next(req);
};
