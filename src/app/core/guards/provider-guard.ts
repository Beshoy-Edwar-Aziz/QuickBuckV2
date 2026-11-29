import { DestroyRef, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { JobproviderService } from '../../features/jobprovider/services/jobprovider-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';

export const providerGuard: CanActivateFn = (route, state) => {
  const jobProviderService = inject(JobproviderService);
  const router = inject(Router)
  return jobProviderService.checkUserProvider().pipe(
  map((res:any)=>{
   return res.userCreatedProvider? router.createUrlTree(['/jobprovider/main']) :true
  },
catchError(()=>{return of(true)})))
};
