import { Component, computed, DestroyRef, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { JobproviderService } from '../../services/jobprovider-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { JobProvider } from '../../models/jobprovider';
import { Jobs, jobSeekerArr } from '../../models/jobs';
import { CreateJobForm } from '../create-job-form/create-job-form';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterLink } from '@angular/router';
import { Placeholder } from '../../../../shared/placeholder/placeholder';
import { finalize, switchMap } from 'rxjs';
import { Chatservice } from '../../../chat/services/chatservice';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Interview } from '../../models/interview';
import { AI } from '../../models/ai';

@Component({
  selector: 'app-main-job-provider',
  imports: [CreateJobForm,TimeagoPipe,RouterLink,Placeholder,ReactiveFormsModule],
  templateUrl: './main-job-provider.html',
  styleUrl: './main-job-provider.css',
})
export class MainJobProvider implements OnInit {
  private readonly jobProviderService = inject(JobproviderService);
  private readonly chatService = inject(Chatservice);
  private readonly toastrService = inject(ToastrService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly reroute = inject(Router);
  private destroy = inject(DestroyRef);
  jobProviderData:WritableSignal<JobProvider> = signal({} as JobProvider);
  jobProviderJobs:WritableSignal<Jobs> = signal({} as Jobs);
  isFormOpen:WritableSignal<boolean> = signal(false);
  editJob:WritableSignal<boolean> = signal(false);
  aiSummary:WritableSignal<AI> = signal({} as AI);
  editProfileForm = signal(false);
  jobId:WritableSignal<string> = signal('');
  interviews:WritableSignal<Interview[]> = signal([]);
  interviewForm!:FormGroup;
  editProfile!:FormGroup;
  unreadMsg = computed(()=>this.chatService.unreadCount())
  isLoading = signal(false);
  viewJobSeeker = signal(false);
  seeker = signal({} as jobSeekerArr);
  stat= signal('');
  seekerStat = signal('');
  profileView = signal('profile');
  isDragged = signal(false);
  imgName = signal('');
  confirmJobCreation(data:boolean){
    this.isFormOpen.set(data);
    this.getCurrentJobProviderJobs();
  }
  openEditProfileForm(){
    this.editProfileForm.set(true);
    this.editProfile.patchValue({
      companyName:this.jobProviderData().companyName
    })
  }
  forminit(){
    this.interviewForm = this.formBuilder.group({
      applicationId:this.formBuilder.control('',[Validators.required]),
      scheduledAt: this.formBuilder.control('',[Validators.required]),
      durationMinutes:this.formBuilder.control(30,[Validators.required])
    });
    this.editProfile = this.formBuilder.group({
      companyName:this.formBuilder.control('',[Validators.required]),
      imgProfile:this.formBuilder.control(null)
    })

  }
  onDrag(event:DragEvent){
    event.stopPropagation();
    event.preventDefault();
    this.isDragged.set(true);
  }
  onDragLeave(event:DragEvent){
    event.stopPropagation();
    event.preventDefault();
    this.isDragged.set(false);
  }
  onDrop(event:any){
    event.stopPropagation();
    event.preventDefault();
    this.isDragged.set(false);
    if (event.dataTransfer?.files && event.dataTransfer?.files.length > 0) {
      const file = event.dataTransfer?.files[0];

      this.editProfile.patchValue({ imgProfile: file });
      this.editProfile.get('imgProfile')?.updateValueAndValidity();
      this.imgName.set(file.name);
    }
  }
  confirmEditingProviderDetails(){
    const formInfo = new FormData();
    formInfo.append("companyName",this.editProfile.get('companyName')?.value);
    formInfo.append("imgProfile",this.editProfile.get('imgProfile')?.value);
    if(this.editProfile.valid){
    this.jobProviderService.editProviderProfile(formInfo)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res:any)=>{
        this.toastrService.success(res.message,"Profile updated successfully!");
      },
      error:(err)=>{
        console.log(err);
      }
    })
    }
  }
  AiSummarizeSeeker(jobApplicantId:string,regenerate?:boolean){
    console.log(regenerate);
    this.jobProviderService.AiSummarizeSeeker(jobApplicantId,regenerate)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res:any)=>{
        console.log(res);
        this.aiSummary.set(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  onImgPicked(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      this.editProfile.patchValue({ imgProfile: file });
      this.editProfile.get('imgProfile')?.updateValueAndValidity();
      this.imgName.set(file.name);
    }
  }
  createInterviewSchedule(applicationId:string){
    this.interviewForm.patchValue({
      applicationId:applicationId
    })
    if(this.interviewForm.valid){
      const raw = this.interviewForm.value;
      const when  = new Date(raw.scheduledAt);
      if(isNaN(when.getTime())){
        return ;
      }
      const payload={
        ...raw,
        scheduledAt:when.toISOString()
      }
      this.jobProviderService.interviewSchedule(payload)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          this.viewJobSeeker.set(false);
          this.getInterviews();
        },
        error:(err)=>{
          console.log(err);
        }
      })
    }
  }
  updateNewAppCount(jobSeekerId:string,jobId:string){
    this.jobProviderService.updateNewAppCount(jobSeekerId,jobId);
  }
  updateJobStatus(jobId:string,event:Event){
    const status = event.currentTarget as HTMLSelectElement;
    this.jobProviderService.updateJobStatus(status.value,jobId)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.toastrService.success(res.message,"Success");
        this.stat.set(res.status);
      },
      error:(err)=>{
        this.toastrService.error(err.error.message,"Error Occured")
      }
    })
  }
  updateSeekerStatus(jobSeekerUserId:string,event:Event,jobId:string){
    const status = event.currentTarget as HTMLSelectElement;
    console.log(status.value);
    this.jobProviderService.updateSeekerStatus(status.value,jobSeekerUserId,jobId)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.toastrService.success(res.message,"Success");
        this.seekerStat.set(res.status);
      },
      error:(err)=>{
        this.toastrService.error(err.error.message,"Error Occured");
      }
    })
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
        this.jobProviderJobs.set(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  message(jobSeekerId:string) {
        this.jobProviderService.getJobProviderData().pipe(
          takeUntilDestroyed(this.destroy),
          switchMap((jobProvider: any) => {
            console.log(jobSeekerId,jobProvider)
            return this.chatService.createConversation(jobSeekerId, jobProvider.jobProvider._id);
          }),
        ).subscribe({
          next:(res)=>{
            this.reroute.navigate([`/message/conversation/${res._id}/${jobSeekerId}`])
          },
          error:(err)=>{
            console.log(err);
          }
        });

    }
    getInterviews(){
      this.jobProviderService.getInterviews()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          this.interviews.set(res.interviews);
        },
        error:(err)=>{
          console.log(err);
        }
      })
    }
    canJoin(i:Interview):boolean{
      if(i.status!=='scheduled'){
        return false;
      }

      const start = new Date(i.scheduledAt).getTime();
      const end = start + i.durationMinutes *60*1000;
      const now  = Date.now();
      return now>=start -10 *60*1000&&now<=end
    }
  ngOnInit(): void {
    this.isLoading.set(true);
    this.jobProviderService.getJobProviderData()
    .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
    .subscribe({
      next:(res)=>{
        this.jobProviderData.set(res.jobProvider);
      },
      error:(err)=>{
        console.log(err);
      }
    })
    this.getCurrentJobProviderJobs();
    this.forminit();
    this.getInterviews();
  }
}
