import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JobproviderService } from '../../services/jobprovider-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-createprovider',
  imports: [ReactiveFormsModule],
  templateUrl: './createprovider.html',
  styleUrl: './createprovider.css',
})
export class Createprovider implements OnInit{
  private readonly formBuilder = inject(FormBuilder);
  private readonly jobProviderService = inject(JobproviderService);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  private destroy = inject(DestroyRef);
  creationForm!:FormGroup;
  onFilePicked(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      console.log(file);
      this.creationForm.patchValue({ imgProfile: file });
      this.creationForm.get('imgProfile')?.updateValueAndValidity();
    }
  }
  forminit():void{
    this.creationForm = this.formBuilder.group({
      companyName:this.formBuilder.control('',[Validators.required,Validators.minLength(5)]),
      companySize:this.formBuilder.control('',[Validators.required,Validators.minLength(5)]),
      website:this.formBuilder.control('',[Validators.required]),
      imgProfile:this.formBuilder.control(null,[Validators.required])
    })
  }
  confirmCreation(){
    if(this.creationForm.valid){
      const formData = new FormData();
      formData.append('companyName',this.creationForm.get('companyName')?.value);
      formData.append('companySize',this.creationForm.get('companySize')?.value);
      formData.append('website',this.creationForm.get('website')?.value);
      formData.append('imgProfile',this.creationForm.get('imgProfile')?.value);
      this.jobProviderService.createJobProvider(formData)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next:(res)=>{
          console.log(res);
          this.toastrService.success("Success","Welcome Aboard");
          this.router.navigate(['/jobprovider/main']);
        },
        error:(err)=>{
          console.log(err);
          this.toastrService.error(err.message,"Error Occured");
        }
      })
    }
  }
  ngOnInit(): void {
    this.forminit();
  }
}
