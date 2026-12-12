import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  Input,
  OnInit,
  signal,
  ViewChild,
  ViewChildren,
  WritableSignal,
} from '@angular/core';
import { JobseekerService } from '../../services/jobseekerservice';
import { Education, Jobseeker, WorkExperience } from '../../models/jobseeker';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { JobproviderService } from '../../../jobprovider/services/jobprovider-service';
import { AppliedJob } from '../../models/job-applied';
import { DatePipe, formatDate } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../../core/auth/services/authservice';
import { Chatservice } from '../../../chat/services/chatservice';
import { JobProvider } from '../../../jobprovider/models/jobprovider';
import { switchMap } from 'rxjs';
import { Daterangepicker } from '../../../../core/Directives/daterangepicker';
import { Interview } from '../../../jobprovider/models/interview';
import { TimeagoPipe } from '../../../../core/pipes/timeago-pipe';
import { env } from '../../../../../enviroments/enviroments';
@Component({
  selector: 'app-profile',
  imports: [DatePipe, ReactiveFormsModule,Daterangepicker,TimeagoPipe,RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  @Input() mode!: string;
  @ViewChild('shareBtn') shareBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('skill') skillInput!: ElementRef<HTMLInputElement>;
  @ViewChildren('dateInput') dateInput!:ElementRef<HTMLInputElement>;
  private readonly jobSeekerService = inject(JobseekerService);
  private readonly jobProviderService = inject(JobproviderService);
  private readonly chatService = inject(Chatservice);
  private readonly authService = inject(AuthService);
  private readonly router = inject(ActivatedRoute);
  private readonly reroute = inject(Router);
  private readonly titleService = inject(Title);
  private readonly toastrService = inject(ToastrService);
  private readonly formBuilder = inject(FormBuilder);
  private destroy = inject(DestroyRef);
  jobSeeker: WritableSignal<Jobseeker> = signal({} as Jobseeker);
  jobProvider: WritableSignal<JobProvider> = signal({} as JobProvider);
  appliedJobs: WritableSignal<[AppliedJob]> = signal([] as any);
  interviews:WritableSignal<Interview[]> = signal([]);
  workExperience: WritableSignal<[WorkExperience]> = signal([] as any);
  education: WritableSignal<[Education]> = signal([] as any);
  jobId: WritableSignal<string> = signal('');
  aboutForm!: FormGroup;
  experienceForm!: FormGroup;
  educationForm!: FormGroup;
  editMainProfileForm!: FormGroup;
  isLoading = signal(false);
  isEdit = signal(false);
  addExp = signal(false);
  addEduc = signal(false);
  editMainProfileInfo = signal(false);
  field = signal('');
  baseUrl: string = "https://https://quick-buck-v2.vercel.app";
  getCurrentJobSeeker(): void {
    this.jobSeekerService
      .getJobSeeker()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (res) => {
          this.jobSeeker.set(res.jobSeeker);
          this.titleService.setTitle(this.jobSeeker().fullName + ' | Profile');
          this.appliedJobs.set(res.appliedJobs);
          this.workExperience.set(res.workExperience);
          this.education.set(res.education);
        },
        error: (err) => {
          console.log(err);
        },
      });
  }
  onDateChange({start,end}:any){
    const present = formatDate(Date.now(),'yyyy-MM-dd','en-us');
    if(end === present){
      end = 'present';
    }
    if(start>end){
      console.log('its wrong')
    }
    new Date(start)
    this.experienceForm.patchValue({from:start,to:end})
  }
  checkRole() {
    return this.authService.checkRole();
  }
  getJobSeekerById(jobId: string) {
    this.jobProviderService
      .getJobSeekerById(jobId)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (res) => {
          this.jobSeeker.set(res.jobSeeker);
          this.workExperience.set(res.workExperience);
          this.education.set(res.education);
        },
      });
  }
  editPart(field: string) {
    this.aboutForm = this.formBuilder.group({});
    this.field.set(field);
    this.isEdit.set(true);
    this.aboutForm.addControl(
      this.field(),
      this.formBuilder.control('', [Validators.minLength(5), Validators.maxLength(2000)]),
    );
    if (this.jobSeeker().about) {
      this.aboutForm.patchValue({
        about: this.jobSeeker().about,
      });
    }
  }
  cancelEdit() {
    this.isEdit.set(false);
  }
  addJobExperience() {
    this.addExp.set(true);
    this.experienceForm = this.formBuilder.group({
      companyName: this.formBuilder.control('', [Validators.required, Validators.minLength(3)]),
      companyLocation: this.formBuilder.control('', [Validators.minLength(5)]),
      position: this.formBuilder.control('', [Validators.required, Validators.minLength(5)]),
      from: this.formBuilder.control('', [Validators.required]),
      to: this.formBuilder.control('', [Validators.required]),
      responsibilty: this.formBuilder.control('', [Validators.required, Validators.minLength(5)]),
    });
  }
  addEducation() {
    this.addEduc.set(true);
    this.educationForm = this.formBuilder.group({
      university: this.formBuilder.control('', [Validators.required, Validators.minLength(5)]),
      degree: this.formBuilder.control('', [Validators.required]),
      startYear: this.formBuilder.control('', [Validators.required]),
      endYear: this.formBuilder.control('', [Validators.required]),
      gpa: this.formBuilder.control('', [Validators.required]),
      totalGpa: this.formBuilder.control('', [Validators.required]),
      field: this.formBuilder.control('', [Validators.required, Validators.minLength(5)]),
    });
  }
  closeJobExp() {
    this.addExp.set(false);
    this.experienceForm.reset();
  }
  closeEduc() {
    this.addEduc.set(false);
    this.educationForm.reset();
  }
  confirmAddJobExperience() {
    console.log(this.experienceForm.value);
    if (this.experienceForm.valid) {
      this.jobSeekerService
        .addWorkExp(this.experienceForm.value)
        .pipe(takeUntilDestroyed(this.destroy))
        .subscribe({
          next: (res) => {
            this.toastrService.success('Experience Added', 'Success');
            this.closeJobExp();
            this.getCurrentJobSeeker();
          },
          error: (err) => {
            this.toastrService.error(err.error.message, 'Error occured');
            console.log(err);
          },
        });
    }
  }
  confirmAddEducation() {
    console.log(this.educationForm.value);
    if (this.educationForm.valid) {
      this.jobSeekerService
        .addEducation(this.educationForm.value)
        .pipe(takeUntilDestroyed(this.destroy))
        .subscribe({
          next: (res) => {
            this.closeEduc();
            this.getCurrentJobSeeker();
            console.log(res);
          },
          error: (err) => {
            console.log(err);
          },
        });
    }
  }
  message() {
    console.log('yes')
    if (this.checkRole() === 'jobprovider') {
      this.jobProviderService.getJobProviderData().pipe(
        takeUntilDestroyed(this.destroy),
        switchMap((jobProvider: any) => {
          console.log(this.jobSeeker(),jobProvider)
          return this.chatService.createConversation(this.jobSeeker()._id, jobProvider.jobProvider._id);
        }),
      ).subscribe({
        next:(res)=>{
          this.reroute.navigate([`/message/conversation/${res._id}/${this.jobSeeker()._id}`])
        },
        error:(err)=>{
          console.log(err);
        }
      });
    }
  }
  addSkill() {
    const value = this.skillInput.nativeElement.value;
    if (value.trim()) {
      this.jobSeeker().skills.push(value);
      this.jobSeeker().skills;
      this.jobSeekerService
        .editJobSeeker({
          skills: this.jobSeeker().skills,
        })
        .pipe(takeUntilDestroyed(this.destroy))
        .subscribe({
          next: (res) => {
            this.toastrService.success('Skill added', 'Success');
            this.skillInput.nativeElement.value = '';
          },
          error: (err) => {
            this.toastrService.error(err.error.message, 'Error Occured');
          },
        });
    }
  }
  deleteSkill(index: number) {
    this.jobSeeker().skills.splice(index, 1);
    this.jobSeekerService
      .editJobSeeker({
        skills: this.jobSeeker().skills,
      })
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (res) => {
          this.toastrService.success('Skill Removed', 'Success');
        },
        error: (err) => {
          this.toastrService.error(err.error.message, 'Error Occured');
        },
      });
  }
  editProfile() {
    this.jobSeekerService
      .editJobSeeker(this.aboutForm.value)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (res) => {
          this.jobSeeker.set(res.jobSeeker);
          this.cancelEdit();
        },
        error: (err) => {
          console.log(err);
        },
      });
  }
  onFilePickedResume(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      console.log(file);
      this.editMainProfileForm.patchValue({ resume: file });
      this.editMainProfileForm.get('resume')?.updateValueAndValidity();
    }
  }
  editMainProfile() {
    this.editMainProfileInfo.set(true);
    this.editMainProfileForm = this.formBuilder.group({
      fullName: this.formBuilder.control('', [Validators.required]),
      resume: this.formBuilder.control(null),
      yearsOfExp: this.formBuilder.control('', [Validators.required]),
      address: this.formBuilder.control('', [Validators.required]),
      jobTitle: this.formBuilder.control('', [Validators.required]),
      imgProfile: this.formBuilder.control(null),
    });
    this.editMainProfileForm.patchValue({
      fullName: this.jobSeeker().fullName,
      yearsOfExp: this.jobSeeker().yearsOfExp,
      address: this.jobSeeker().address,
      jobTitle: this.jobSeeker().jobTitle,
      resume: JSON.stringify(this.jobSeeker().resume),
      imgProfile: JSON.stringify(this.jobSeeker().imgProfile),
    });
    console.log(this.editMainProfileForm.value);
  }
  onFilePickedImg(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      console.log(file);
      this.editMainProfileForm.patchValue({ imgProfile: file });
      this.editMainProfileForm.get('imgProfile')?.updateValueAndValidity();
    }
  }
  confirmEditMainProfileInfo() {
    console.log(this.editMainProfileForm.value);
    if (this.editMainProfileForm.valid) {
      const formData = new FormData();
      Object.keys(this.editMainProfileForm.value).forEach((key) => {
        const value = this.editMainProfileForm.value[key];
        formData.append(key, value);
      });
      this.jobSeekerService
        .editJobSeeker(formData)
        .pipe(takeUntilDestroyed(this.destroy))
        .subscribe({
          next: (res) => {
            this.jobSeeker.set(res.jobSeeker);
            this.closeMainProfile();
            this.toastrService.success('Profile edited successfully', 'Success');
          },
          error: (err) => {
            console.log(err);
            this.toastrService.error(err.error.message, 'Error occured');
          },
        });
    }
  }
  closeMainProfile() {
    this.editMainProfileInfo.set(false);
    this.editMainProfileForm.reset();
  }
  copyProfileLink() {
    navigator.clipboard.writeText(`${this.baseUrl}/jobprovider/candidate/${this.jobSeeker()._id}`);
    this.shareBtn.nativeElement.innerText = 'Copied!';
    setTimeout(() => {
      this.shareBtn.nativeElement.innerText = 'Share';
    }, 1000);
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
    if (this.mode === 'viewer') {
      this.router.paramMap.subscribe({
        next: (route) => {
          const id = route.get('jobSeekerId');
          this.getJobSeekerById(id!);
        },
      });

    } else if (this.mode === 'owner') {
      this.getCurrentJobSeeker();
      this.getInterviews();
    }
  }

}


