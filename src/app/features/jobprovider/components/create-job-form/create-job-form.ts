import { Component, DestroyRef, EventEmitter, inject, Input, OnInit, Output, signal, WritableSignal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JobproviderService } from '../../services/jobprovider-service';
import { takeUntil } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-create-job-form',
  imports: [ReactiveFormsModule],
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

  get skillsArray():FormArray{
    return this.createJobForm.get('requiredSkills') as FormArray;
  }
  addSkill(){
    this.skillsArray.push(this.formBuilder.control(null,[Validators.required]));
  }
  removeSkill(index:number){
    console.log(index);
    console.log(this.skillsArray);
    this.skillsArray.removeAt(index);
  }
  forminit(){
    this.createJobForm = this.formBuilder.group({
      title: this.formBuilder.control('',[Validators.required,Validators.minLength(5)]),
      description:this.formBuilder.control('',[Validators.required,Validators.minLength(10)]),
      requiredSkills:this.formBuilder.array([
      ])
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
    }else{
      this.skillsArray.push(this.formBuilder.control('',[Validators.required]))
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
