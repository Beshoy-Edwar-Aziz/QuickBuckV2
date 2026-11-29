import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AuthService as auth } from '../../services/authservice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';


@Component({
  selector: 'app-complete',
  imports: [],
  templateUrl: './complete.html',
  styleUrl: './complete.css',
})
export class Complete {
  private readonly authService = inject(auth);
  protected auth = inject(AuthService);
  private readonly router = inject(Router);
  private destroy = inject(DestroyRef);
  role = signal('jobseeker');
  completeStep(){
    this.authService.completeStep(this.authService.getTempToken()!,this.role())
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.authService.saveToken(res.token);
         if(this.authService.checkRole() === 'jobprovider'){
            this.router.navigate(['/jobprovider/create']);
          }
          else if(this.authService.checkRole() === 'jobseeker'){
            this.router.navigate(['/jobseeker/create']);
          }
      },
      error:(err)=>{
        console.log(err);
        // this.auth.logout();
      }
    })
  }
}
