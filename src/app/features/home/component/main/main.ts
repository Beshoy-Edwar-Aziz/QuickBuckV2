import { Component, computed, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Navbar } from '../../../../shared/navbar/navbar';
import { Footer } from '../../../../shared/footer/footer';
import { AuthService } from '../../../../core/auth/services/authservice';
import { jwtDecode } from 'jwt-decode';
import { JobproviderService } from '../../../jobprovider/services/jobprovider-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Jobjobprovider } from '../../../jobprovider/models/jobjobprovider';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { RouterLink } from '@angular/router';
import { Jobcard } from '../../../featuredjobs/components/jobcard/jobcard';
import { Placeholder } from '../../../../shared/placeholder/placeholder';
import { finalize } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-main',
  imports: [Navbar,Footer,TimeagoPipe,RouterLink,Jobcard,Placeholder,ReactiveFormsModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly jobProviderService = inject(JobproviderService);
  private destroy = inject(DestroyRef);
  layout:WritableSignal<string> = signal('');
  jobs:WritableSignal<Jobjobprovider> = signal({} as Jobjobprovider);
  showJobFeed = signal(false);
  isLoading:WritableSignal<boolean> = signal(false);
  search = new FormControl('',{nonNullable:true})
  popularTags = ['Remote','Developer','Design','Marketing'];
  previewJobs = computed(()=>this.jobs().jobs.slice(0,3))
  checkUserAuthAndRole(){
    if(this.authService.getToken()){
      const user:any = jwtDecode(this.authService.getToken()!);
      this.layout.set(user.role);
    }
  }
  getJobs(){
    this.isLoading.set(true);
    this.jobProviderService.getJobs(1)
    .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
    .subscribe({
      next:(res)=>{
        this.jobs.set(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  ngOnInit(): void {
    this.checkUserAuthAndRole();
    this.getJobs();
  }
}
