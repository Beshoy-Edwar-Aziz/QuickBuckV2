import { Component, DestroyRef, ElementRef, inject, ViewChild } from '@angular/core';
import { AuthService } from '../../services/authservice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-resetpassword',
  imports: [],
  templateUrl: './resetpassword.html',
  styleUrl: './resetpassword.css',
})
export class Resetpassword {
  @ViewChild('email') emailInput!:ElementRef<HTMLInputElement>;
  private readonly authService = inject(AuthService);
  private readonly toastrService = inject(ToastrService);
  private destroy = inject(DestroyRef);
  confirmReset(){
    if(this.emailInput.nativeElement.value.trim()){
      console.log(this.emailInput.nativeElement.value);
      this.authService.resetPassword(this.emailInput.nativeElement.value)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          this.toastrService.show("An Email Was Sent To Confirm Password","Reset Email Confirmation Required");
        },
        error:(err)=>{
          this.toastrService.error(err.error.message,"Error Occured");
          console.log(err);
        }
      })
    }
  }
}
