import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService as auth } from '../../services/authservice';
import { ToastrService } from 'ngx-toastr';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Chatservice } from '../../../../features/chat/services/chatservice';
import { AuthService } from '@auth0/auth0-angular';
import { filter, switchMap, take } from 'rxjs';
import { Notificationservice } from '../../../../features/Notifications/services/notificationservice';

@Component({
  selector: 'app-login',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  private readonly authService = inject(auth);
  protected auth = inject(AuthService,{optional:true});
  private readonly chatService = inject(Chatservice);
  private readonly notificationService = inject(Notificationservice);
  private readonly formBuilder = inject(FormBuilder);
  private destroy = inject(DestroyRef);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  loginForm!:FormGroup;

  forminit(){
    this.loginForm = this.formBuilder.group({
      email:this.formBuilder.control('',[Validators.email,Validators.required]),
      password:this.formBuilder.control('',[Validators.required])
    })
  }
  confirmLogin(){
    if(this.loginForm.valid){
      this.authService.login(this.loginForm.value)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          this.authService.saveToken(res.token);
          console.log(this.authService.checkRole())
          if(this.authService.checkRole() === 'jobprovider'){
            this.router.navigate(['/jobprovider/create']);
          }
          else if(this.authService.checkRole() === 'jobseeker'){
            this.router.navigate(['/jobseeker/create']);
          }
          this.chatService.connect();
          this.chatService.unreadInit();
          this.notificationService.refreshInit();
          this.toastrService.success("You've Successfully Logged in","Welcome Aboard");
        },
        error:(err)=>{
          console.log(err);
          this.toastrService.error(err.message);
        }
      })
    }
  }
  ngOnInit(): void {
    this.forminit();

  }
  }

