import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { AuthService as auth } from '../../services/authservice';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ValidationMessages } from '../../../../shared/validation-messages/validation-messages';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule,ValidationMessages],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements OnInit {
  private readonly authService = inject(auth);
   protected readonly window = window;
  protected auth = inject(AuthService,{optional:true});
  private readonly formBuilder = inject(FormBuilder);
  private destroy = inject(DestroyRef);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  signupForm!: FormGroup;
  forminit(): void {
    this.signupForm = this.formBuilder.group({
      email: this.formBuilder.control('', [Validators.email, Validators.required]),
      password: this.formBuilder.control('', [
        Validators.minLength(8),
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ]),
      confirmPassword: this.formBuilder.control('', [Validators.required]),
      role:this.formBuilder.control('',[Validators.required])
    },{
      validators:this.confirmPasswordValidation
    });
  }
  confirmPasswordValidation(controls: AbstractControl) {
    return controls.get('password')?.value === controls.get('confirmPassword')?.value
      ? null
      : { mismatch: true };
  }
  confirmSignup(){
    if(this.signupForm.valid){
      console.log(this.signupForm.value);
      this.authService.signup(this.signupForm.value)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          console.log(res);
          this.toastrService.success("You Successfully Signed Up!","Congratulations!");
          this.router.navigate(['/auth/login']);
        },
        error:(err)=>{
          console.log(err);
          this.toastrService.error(err.message,"Error Occured");
        }
      })
    }
  }
  ngOnInit(): void {
    this.forminit();
  }
}
