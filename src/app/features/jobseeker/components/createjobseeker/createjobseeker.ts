import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { JobseekerService } from '../../services/jobseekerservice';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

@Component({
  selector: 'app-createjobseeker',
  imports: [ReactiveFormsModule],
  templateUrl: './createjobseeker.html',
  styleUrl: './createjobseeker.css',
})
export class Createjobseeker implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly jobSeekerService = inject(JobseekerService);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  private destroy = inject(DestroyRef);
  creationForm!:FormGroup

  forminit(){
   this.creationForm =  this.formBuilder.group({
      fullName:this.formBuilder.control('',[Validators.required,Validators.minLength(5)]),
      jobTitle:this.formBuilder.control('',[Validators.required,Validators.minLength(5)]),
      age:this.formBuilder.control('',[Validators.required]),
      yearsOfExp:this.formBuilder.control('',[Validators.required]),
      address:this.formBuilder.control('',[Validators.required,Validators.minLength(5)]),
      imgProfile:this.formBuilder.control(null,[Validators.required]),
      resume:this.formBuilder.control(''),
      skills:this.formBuilder.array([
        this.formBuilder.control('',[Validators.required])
      ])
    })
  }
  get skills():FormArray{
    return this.creationForm.get('skills') as FormArray;
  }
  addSkill(){
    this.skills.push(this.formBuilder.control('',[Validators.required]))
  }
  removeSkill(index:number){
    this.skills.removeAt(index);
  }

   onFilePickedImg(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      console.log(file);
      this.creationForm.patchValue({ imgProfile: file });
      this.creationForm.get('imgProfile')?.updateValueAndValidity();
    }
  }
  onFilePickedResume(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      console.log(file);
      this.creationForm.patchValue({ resume: file });
      this.creationForm.get('resume')?.updateValueAndValidity();
    }
  }
  confirmCreation(){
    console.log(this.creationForm.value);
    if(this.creationForm.valid){
    const formData = new FormData();
    formData.append('fullName',this.creationForm.get('fullName')?.value);
    formData.append('jobTitle',this.creationForm.get('jobTitle')?.value);
    formData.append('imgProfile',this.creationForm.get('imgProfile')?.value);
    formData.append('resume',this.creationForm.get('resume')?.value);
    formData.append('age',this.creationForm.get('age')?.value);
    formData.append('yearsOfExp',this.creationForm.get('yearsOfExp')?.value);
    formData.append('address',this.creationForm.get('address')?.value);
    formData.append('skills',this.skills.value);
    this.jobSeekerService.createJobSeeker(formData)
    .pipe(takeUntilDestroyed(this.destroy))
    .subscribe({
      next:(res)=>{
        this.toastrService.success("Congratulations","Welcome aboard!");
        this.router.navigate(['/jobseeker/profile']);
        console.log(res);
      },
      error:(err)=>{
        this.toastrService.error("Error occured","Something went wrong while creating your account please try again.")
        console.log(err);
      }
    })
    }
  }
  ngOnInit(): void {
    this.forminit();

  }
}
