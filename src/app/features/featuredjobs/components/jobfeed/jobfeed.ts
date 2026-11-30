import { Component, DestroyRef, inject, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { Jobcard } from '../jobcard/jobcard';
import { JobproviderService } from '../../../jobprovider/services/jobprovider-service';
import { Jobjobprovider } from '../../../jobprovider/models/jobjobprovider';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { Placeholder } from '../../../../shared/placeholder/placeholder';
import { AuthService } from '../../../../core/auth/services/authservice';
import { Navbar } from '../../../../shared/navbar/navbar';
import { Footer } from '../../../../shared/footer/footer';

@Component({
  selector: 'app-jobfeed',
  imports: [Jobcard,Placeholder,Navbar,Footer],
  templateUrl: './jobfeed.html',
  styleUrl: './jobfeed.css',
})
export class Jobfeed implements OnInit {
  private readonly jobProviderService = inject(JobproviderService);
  private readonly authService = inject(AuthService);
  private destroy = inject(DestroyRef);
  jobs:WritableSignal<Jobjobprovider> = signal({} as Jobjobprovider);
  showJobFeed = signal(true);
  isLoading = signal(false);
  layout=signal('');
  getJobs(){
    this.isLoading.set(true);
    this.jobProviderService.getJobs()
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
    this.getJobs();
    this.layout.set(this.authService.checkRole());
  }
}
