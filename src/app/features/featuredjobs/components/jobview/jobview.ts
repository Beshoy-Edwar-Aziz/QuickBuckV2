import { Component, computed, DestroyRef, ElementRef, inject, OnInit, signal, ViewChild, WritableSignal } from '@angular/core';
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
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-jobview',
  imports: [Jobcard,TimeagoPipe,Placeholder,Navbar,Footer,RouterLink,ReactiveFormsModule],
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
  private readonly formBuilder = inject(FormBuilder);
  private destroy = inject(DestroyRef);
  jobId:WritableSignal<string> = signal('');
  job:WritableSignal<Job> = signal({} as Job);
  showBtn = signal(false);
  isLoading= signal(false);
  applyToJob = signal(false);
  layout = signal('');
  isUserLogged = signal(false);
  answerForm!:FormGroup;

  get answersArray():FormArray{
    return this.answerForm.get('answers') as FormArray;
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
  openJob(){
    this.applyToJob.set(!this.applyToJob());
    this.buildForm();
  }
  applyForJob(){
    this.isLoading.set(true);
    if(this.checkRole()==='jobseeker' && this.answerForm.valid){
      console.log(this.answerForm.value)
      this.jobSeekerService.applyForJob(this.jobId(),this.answerForm.value)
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
  formInit(){
    this.answerForm = this.formBuilder.group({
      answers:this.formBuilder.array([])
    })
  }
  ngOnInit(): void {
    this.formInit();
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
  private buildForm(){
    this.job().questions.forEach((q)=>{
      const initialValue = q.questionType === 'boolean' ? 'checkbox' : '';
      const validator = q.required?[q.questionType==='boolean'?Validators.requiredTrue:Validators.required]:
      []
      const answerGroup = this.formBuilder.group({
        questionId:q._id,
        questionTitle:q.questionTitle,
        answer:this.formBuilder.control(initialValue,validator)
      })
      this.answersArray.push(answerGroup);
    })
  }
}
