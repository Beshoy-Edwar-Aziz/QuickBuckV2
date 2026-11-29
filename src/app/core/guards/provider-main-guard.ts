import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { JobproviderService } from '../../features/jobprovider/services/jobprovider-service';
import { catchError, map, of } from 'rxjs';

export const providerMainGuard: CanActivateFn = (route, state) => {
const jobProviderService = inject(JobproviderService);
  const router = inject(Router)
  return jobProviderService.checkUserProvider().pipe(
  map((res:any)=>{
   return res.userCreatedProvider?  true:router.createUrlTree(['/jobprovider/create'])
  },
catchError(()=>{return of(true)})))
};
