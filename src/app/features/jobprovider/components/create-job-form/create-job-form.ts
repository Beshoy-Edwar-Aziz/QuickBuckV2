import { Component, DestroyRef, EventEmitter, inject, Input, OnInit, Output, signal, WritableSignal } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JobproviderService } from '../../services/jobprovider-service';
import { takeUntil } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-create-job-form',
  imports: [ReactiveFormsModule,TitleCasePipe],
  templateUrl: './create-job-form.html',
  styleUrl: './create-job-form.css',
})
export class CreateJobForm implements OnInit{
  @Output() closeForm = new EventEmitter<boolean>();
  @Input() isEdit:WritableSignal<boolean> = signal(false);
  @Input() jobId:WritableSignal<string> = signal('');
  private readonly formBuilder = inject(FormBuilder);
  private readonly jobProviderService = inject(JobproviderService);
  private readonly toastrService = inject(ToastrService);
  private destroy = inject(DestroyRef);
  createJobForm!:FormGroup;
  skills:WritableSignal<string[]> = signal([]);
  skillInput = new FormControl();
  categories = ['development', 'design', 'marketing', 'finance', 'sales', 'support', 'other'];
  jobType = ['full-time','part-time','contract','internship','freelance'];
  workMode = ['onsite','remote','hybrid'];
  get skillsArray():FormArray{
    return this.createJobForm.get('requiredSkills') as FormArray;
  }
  get questionsArray():FormArray{
    return this.createJobForm.get('questions') as FormArray;
  }
  getQuestionOptions(index:number):FormArray{
    return this.questionsArray.at(index).get('options') as FormArray;
  }
  addOption(index:number){
   this.getQuestionOptions(index).push(this.formBuilder.control('',[Validators.required]))
  }
  removeOption(index:number,optionIndex:number){
    this.getQuestionOptions(index).removeAt(optionIndex);
  }
  addQuestion(){
    this.questionsArray.push(this.formBuilder.group({
      questionTitle:this.formBuilder.control('',[Validators.required]),
      questionType:this.formBuilder.control('text',[Validators.required]),
      required:this.formBuilder.control(false),
      options:this.formBuilder.array([])
    }))
  }
  removeQuestion(index:number){
    this.questionsArray.removeAt(index);
  }
  addSkill(){
    const value = this.skillInput.value;
    if(value.trim()){
    this.skillsArray.push(this.formBuilder.control(value,[Validators.required]));
     this.skillInput.reset();
    }
  }
  removeSkill(index:number){
    console.log(index);
    this.skillsArray.removeAt(index);
  }
  forminit(){
    this.createJobForm = this.formBuilder.group({
      title: this.formBuilder.control('',[Validators.required,Validators.minLength(5)]),
      description:this.formBuilder.control('',[Validators.required,Validators.minLength(10)]),
      requiredSkills:this.formBuilder.array([
      ]),
      questions:this.formBuilder.array([
      ]),
      jobType:this.formBuilder.control('',[Validators.required]),
      category:this.formBuilder.control('',[Validators.required]),
      salaryMin:this.formBuilder.control(0),
      salaryMax:this.formBuilder.control(0),
      salaryCurrency:this.formBuilder.control('',{nonNullable:true}),
      location:this.formBuilder.control('',{nonNullable:true}),
      workMode:this.formBuilder.control('',[Validators.required])
    })
    if(this.isEdit()){
      this.jobProviderService.getJobById(this.jobId())
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          console.log(res);
          this.createJobForm.patchValue({
            title:res.title,
            description:res.description,
          })
        if(res.requiredSkills.length>0){
          res.requiredSkills.forEach((s:string)=>{
          this.skillsArray.push(this.formBuilder.control(s,[Validators.required]))
          })
        }else{
          this.skillsArray.push(this.formBuilder.control('',[Validators.required]))
        }
        },
        error:(err)=>{
          console.log(err);
        }
      })
    }
  }
  confirmCloseForm(){
    this.closeForm.emit(false);
    this.isEdit.set(false);
    this.createJobForm.reset();
  }
  confirmCreateJobPost(){

    if(this.createJobForm.valid){
      console.log(this.createJobForm.value)
      this.jobProviderService.createJobPost(this.createJobForm.value)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          console.log(res);
          this.toastrService.success(res.message);
          this.confirmCloseForm();
        },
        error:(err)=>{
          this.toastrService.error("Error occured","Something went wrong while creating job");
        }
      })
    }
  }
  confirmEditJobPost(jobId:string){
    if(this.createJobForm.valid){
      this.jobProviderService.editJobPost(jobId,this.createJobForm.value)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          this.toastrService.success('Job updated','Job has been successfully updated');
          this.confirmCloseForm();
        },
        error:(err)=>{
          console.log(err);
          this.toastrService.error("Error occured","Operation failed");
        }
      })
    }
  }
  ngOnInit(): void {
    this.forminit();
  }
}
