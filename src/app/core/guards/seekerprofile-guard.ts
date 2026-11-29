import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { JobseekerService } from '../../features/jobseeker/services/jobseekerservice';
import { catchError, map, of } from 'rxjs';

export const seekerprofileGuard: CanActivateFn = (route, state) => {
  const jobSeekerService = inject(JobseekerService);
  const router = inject(Router);
  return jobSeekerService.checkUserSeeker().pipe(
    map((res)=>{
      return res.userCreatedSeeker?true:router.createUrlTree(['/jobseeker/create'])
    }),
    catchError(()=>{
      return of(true)
    })
  )
};
