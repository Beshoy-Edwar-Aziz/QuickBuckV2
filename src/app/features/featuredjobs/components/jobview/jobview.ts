import { Component, computed, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Jobcard } from '../jobcard/jobcard';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JobproviderService } from '../../../jobprovider/services/jobprovider-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Job } from '../../../jobprovider/models/jobjobprovider';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { Title } from '@angular/platform-browser';
import { AuthService } from '../../../../core/auth/services/authservice';
import { finalize } from 'rxjs';
import { Placeholder } from '../../../../shared/placeholder/placeholder';
import { Navbar } from '../../../../shared/navbar/navbar';
import { Footer } from '../../../../shared/footer/footer';
import { JobseekerService } from '../../../jobseeker/services/jobseekerservice';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-jobview',
  imports: [Jobcard,TimeagoPipe,Placeholder,Navbar,Footer,RouterLink],
  templateUrl: './jobview.html',
  styleUrl: './jobview.css',
})
export class Jobview implements OnInit {
  private readonly router = inject(ActivatedRoute);
  private readonly jobProvider = inject(JobproviderService);
  private readonly jobSeekerService = inject(JobseekerService);
  private readonly authService = inject(AuthService);
  private readonly titleService = inject(Title);
  private readonly toastrService = inject(ToastrService);
  private destroy = inject(DestroyRef);
  jobId:WritableSignal<string> = signal('');
  job:WritableSignal<Job> = signal({} as Job);
  showBtn = signal(false);
  isLoading= signal(false);
  applyToJob = signal(false);

  layout = signal('');
  isUserLogged = signal(false);
  openJobApply(){
    this.applyToJob.set(true);
  }
  getJob(jobId:string){
    this.isLoading.set(true);
    this.jobProvider.getJobById(jobId)
    .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
    .subscribe({
      next:(res)=>{
        this.job.set(res);
        this.titleService.setTitle(this.job().title)
        console.log(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  applyForJob(){
    this.isLoading.set(true);
    if(this.checkRole()==='jobseeker'){
      this.jobSeekerService.applyForJob(this.jobId())
      .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
      .subscribe({
        next:(res)=>{
          this.toastrService.success("Applied successfully",res.message);
        },
        error:(err)=>{
          this.toastrService.error(err.error.message,"Error Occured");
          console.log(err);
        }
      })
    }
  }
  checkRole(){
    return this.authService.checkRole()
  }
  ngOnInit(): void {
    this.router.paramMap.subscribe({
      next:(currentRoute)=>{
        this.jobId.set(currentRoute.get('jobId')!);
      },
      error:(err)=>{
        console.log(err);
      }
    })
    this.getJob(this.jobId());
    this.layout.set(this.checkRole());
  }
}
