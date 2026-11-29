import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/services/authservice';
import { inject } from '@angular/core';

export const loggedGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  console.log("is it")
  return authService.isAuthenticated()? router.createUrlTree(['/home']):true ;
};
