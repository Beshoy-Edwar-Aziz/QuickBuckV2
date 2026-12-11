import { Component, computed, DestroyRef, inject, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { Jobcard } from '../jobcard/jobcard';
import { JobproviderService } from '../../../jobprovider/services/jobprovider-service';
import { Jobjobprovider } from '../../../jobprovider/models/jobjobprovider';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, finalize, switchMap } from 'rxjs';
import { Placeholder } from '../../../../shared/placeholder/placeholder';
import { AuthService } from '../../../../core/auth/services/authservice';
import { Navbar } from '../../../../shared/navbar/navbar';
import { Footer } from '../../../../shared/footer/footer';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-jobfeed',
  imports: [Jobcard,Placeholder,Navbar,Footer,ReactiveFormsModule],
  templateUrl: './jobfeed.html',
  styleUrl: './jobfeed.css',
})
export class Jobfeed implements OnInit {
  private readonly jobProviderService = inject(JobproviderService);
  private readonly authService = inject(AuthService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private destroy = inject(DestroyRef);
  jobs:WritableSignal<Jobjobprovider> = signal({} as Jobjobprovider);
  showJobFeed = signal(true);
  isLoading = signal(false);
  layout=signal('');
  currentPage = computed(()=>this.jobProviderService.currentPage());
  lastPage = signal(1);
  searchInput = new FormControl('');
  getJobs(search:string=''){
    this.isLoading.set(true);
    this.jobProviderService.getJobs(this.currentPage())
    .pipe(takeUntilDestroyed(this.destroy),finalize(()=>this.isLoading.set(false)))
    .subscribe({
      next:(res)=>{
        console.log(res);
        this.jobs.set(res);
        const lastPage = Math.ceil(res.total/5)
        this.lastPage.set(lastPage);
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  ngOnInit(): void {
    this.getJobs();
    this.layout.set(this.authService.checkRole());
    this.searchInput.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((value)=>{
        return this.jobProviderService.getJobs(1,value!)
      })
    ).subscribe({
      next:(res)=>{
        this.jobs.set(res);
      },
      error:(err)=>{
        console.log(err);
      }
    })
    this.activatedRoute.queryParamMap.pipe(takeUntilDestroyed(this.destroy),
    switchMap((value)=>{
      console.log(value.get('q'))
      return this.jobProviderService.getJobs(1,value.get('q')!)
    }))
    .subscribe({
      next:(res)=>{
        this.jobs.set(res)
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
  nextPage(){
    this.jobProviderService.currentPage.update((value)=>{
      return value+1
    })
    this.getJobs();
  }
  previousPage(){
    this.jobProviderService.currentPage.update((value)=>{
      return value-1
    })
    this.getJobs();
  }
}
