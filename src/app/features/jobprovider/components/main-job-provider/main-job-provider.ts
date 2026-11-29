import { Component, computed, DestroyRef, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { JobproviderService } from '../../services/jobprovider-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { JobProvider } from '../../models/jobprovider';
import { Jobs } from '../../models/jobs';
import { CreateJobForm } from '../create-job-form/create-job-form';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { Placeholder } from '../../../../shared/placeholder/placeholder';
import { finalize } from 'rxjs';
import { Chatservice } from '../../../chat/services/chatservice';

@Component({
  selector: 'app-main-job-provider',
  imports: [CreateJobForm,TimeagoPipe,RouterLink,Placeholder],
  templateUrl: './main-job-provider.html',
  styleUrl: './main-job-provider.css',
})
export class MainJobProvider implements OnInit {
  private readonly jobProviderService = inject(JobproviderService);
  private readonly chatService = inject(Chatservice);
  private readonly toastrService = inject(ToastrService);
  private destroy = inject(DestroyRef);
  jobProviderData:WritableSignal<JobProvider> = signal({} as JobProvider);
  jobProviderJobs:WritableSignal<Jobs> = signal({} as Jobs);
  isFormOpen:WritableSignal<boolean> = signal(false);
  editJob:WritableSignal<boolean> = signal(false);
  jobId:WritableSignal<string> = signal('');
  unreadMsg = computed(()=>this.chatService.unreadCount())
  isLoading = signal(false);
  confirmJobCreation(data:boolean){
    this.isFormOpen.set(data);
    this.getCurrentJobProviderJobs();
  }
  updateNewAppCount(jobSeekerId:string,jobId:string){
    console.log('confirm')
    this.jobProviderService.updateNewAppCount(jobSeekerId,jobId);
  }
  confirmEditJob(jobId:string){
    this.isFormOpen.set(true);
    this.editJob.set(true);
    this.jobId.set(jobId);
  }
  deleteJob(jobId:string){
    this.isLoading.set(true);
    this.jobProviderService.deleteJobPost(jobId)
    .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
    .subscribe({
      next:(res)=>{
        this.toastrService.success("Success","Job successfully created");
        this.getCurrentJobProviderJobs();
      },
      error:(err)=>{
        this.toastrService.error("Error occured","Error occured during operation");
      }
    })
  }
  getCurrentJobProviderJobs(){
    this.isLoading.set(true);
    this.jobProviderService.getCurrentProviderJobs()
    .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
    .subscribe({
      next:(res)=>{
        console.log(res);
        this.jobProviderJobs.set(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  ngOnInit(): void {
    this.isLoading.set(true);
    this.jobProviderService.getJobProviderData()
    .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
    .subscribe({
      next:(res)=>{
        console.log(res);
        this.jobProviderData.set(res.jobProvider);
      },
      error:(err)=>{
        console.log(err);
      }
    })
    this.getCurrentJobProviderJobs();
  }
}
