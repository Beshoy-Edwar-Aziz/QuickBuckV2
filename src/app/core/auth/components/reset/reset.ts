import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../services/authservice';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-reset',
  imports: [ReactiveFormsModule],
  templateUrl: './reset.html',
  styleUrl: './reset.css',
})
export class Reset implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private destroy = inject(DestroyRef);
  confirmForm!: FormGroup;
  token = signal('');
  userId = signal('');
  formInit() {
    this.confirmForm = this.formBuilder.group(
      {
        newPassword: this.formBuilder.control('', [
          Validators.required,
          Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
          Validators.minLength(8),
        ]),
        confirmPassword: this.formBuilder.control('', [Validators.required]),
      },
      {
        validators: this.confirmPasswordValidation,
      },
    );
  }
  confirmPasswordValidation(controls: AbstractControl) {
    return controls.get('newPassword')?.value === controls.get('confirmPassword')?.value
      ? null
      : { mismatch: true };
  }
  confirmNewPassword() {
    if (this.confirmForm.valid) {
      console.log(this.userId(), this.authService.getResetToken());
      this.authService
        .confirmNewPassword(
          this.userId(),
          this.confirmForm.get('newPassword')?.value,
          this.authService.getResetToken()!,
        )
        .pipe(takeUntilDestroyed(this.destroy))
        .subscribe({
          next: (res) => {
            this.router.navigate(['/auth/login']);
          },
          error: (err) => {
            console.log(err);
          },
        });
    }
  }
  ngOnInit(): void {
    this.formInit();
    this.activatedRoute.paramMap.subscribe({
      next: (value) => {
        const token = value.get('token');
        this.token.set(token!);
        this.authService
          .resetPasswordToken(token!)
          .pipe(takeUntilDestroyed(this.destroy))
          .subscribe({
            next: (res) => {
              console.log(res);
              this.authService.saveResetPasswordToken(res.passwordToken);
              this.userId.set(res.userId);
            },
            error: (err) => {
              console.log(err);
            },
          });
      },
    });
  }
}
