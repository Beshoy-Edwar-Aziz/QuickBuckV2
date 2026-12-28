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
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-jobview',
  imports: [Jobcard,TimeagoPipe,Placeholder,Navbar,Footer,RouterLink,ReactiveFormsModule,TitleCasePipe],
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
  isDragged = signal(false);
  answerForm!:FormGroup;
  fileInput = new FormControl('',[Validators.required]);
  booleanAnswer = signal('');
  selectedTab = signal('step2');
  resumeName = signal('');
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
    this.buildForm();

      },
      error:(err)=>{
        console.log(err);
      }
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

      this.fileInput.patchValue(file);
      this.fileInput.updateValueAndValidity();
      this.resumeName.set(file.name);
    }
  }
  setAnswer(event:Event,index:number){
    const button = event.currentTarget as HTMLButtonElement;
    this.booleanAnswer.set(button.name);
    this.answersArray.controls[index].patchValue({
      answer:button.value
    })
  }
   onFilePickedResume(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];

      this.fileInput.patchValue(file);
      this.fileInput.updateValueAndValidity();
      this.resumeName.set(file.name);
    }
  }

  openSecondTab(){
    this.selectedTab.set('step2');
  }
  openThirdTab(){
    this.selectedTab.set('questions');
  }
  openJob(){
    this.applyToJob.set(!this.applyToJob());
  }
  applyForJob(){
    this.isLoading.set(true);
      console.log(this.answerForm.value.answers)
    if(this.checkRole()==='jobseeker' && this.answerForm.valid&&this.fileInput.valid){
      const formData = new FormData();
      formData.append('resume',this.fileInput.value!)
      formData.append('answers',JSON.stringify(this.answerForm.value));
      formData.append('jobId',this.jobId());
      this.jobSeekerService.applyForJob(formData)
      .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
      .subscribe({
        next:(res)=>{
          this.toastrService.success("Applied successfully",res.message);
          this.applyToJob.set(false);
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
      const initialValue = q.questionType === 'boolean' ? '' : '';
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
