import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { AuthService as auth} from '../../services/authservice';
import { AuthService } from '@auth0/auth0-angular';
import { filter, switchMap, take } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sso-callback',
  imports: [],
  templateUrl: './sso-callback.html',
  styleUrl: './sso-callback.css',
})
export class SsoCallback implements OnInit {
  private readonly authService = inject(auth);
  private readonly router = inject(Router);
  protected auth = inject(AuthService,{optional:true});
  private destroy = inject(DestroyRef);
  ngOnInit(): void {
    this.auth!.isAuthenticated$.pipe(
      filter((isAuth)=>isAuth),
      take(1),switchMap(()=>{
        return  this.auth!.idTokenClaims$.pipe(
      filter((claims): claims is NonNullable<typeof claims> => !!claims?.__raw),
      take(1),
      switchMap((claims)=>{
        return this.authService.getSSO(claims)
      })
    )
      }),
      takeUntilDestroyed(this.destroy)
    )
    .subscribe({
      next:(res)=>{
        if(res.requiresRole){
          this.authService.saveTempToken(res.tempoToken);
          this.router.navigate(['/auth/complete'])
        }else{
          this.authService.saveToken(res.token);
           if(this.authService.checkRole() === 'jobprovider'){
            this.router.navigate(['/jobprovider/create']);
          }
          else if(this.authService.checkRole() === 'jobseeker'){
            this.router.navigate(['/jobseeker/create']);
          }
        }
      },
      error:(err)=>{
        console.log(err);
        // this.auth.logout();
      }
    })
  }
}
