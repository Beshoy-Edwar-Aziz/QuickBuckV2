import { HttpClient } from '@angular/common/http';
import { DestroyRef, inject, Injectable, signal, WritableSignal } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { AuthService } from '../../../core/auth/services/authservice';
import { Job } from '../models/jobs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { env } from '../../../../enviroments/enviroments';

@Injectable({
  providedIn: 'root',
})
export class JobproviderService {
  private readonly authService = inject(AuthService);
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router)
  userProvider!:WritableSignal<boolean>;
  baseUrl:string = env.base_url;
  currentPage = signal(1);
  createJobProvider(companyInfo:any):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/jobprovider/create`,companyInfo,{
      headers:{
        Authorization: `Bearer ${this.authService.getToken()}`
      }
    })
  }
  getJobs(page:number,query:string=''):Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/job/jobs?page=${page}&search=${query}`);
  }
  getJobProviderById(jobProviderId:string):Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/getJobProvider/${jobProviderId}`)
  }
  getJobProviderData():Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/jobprovider/getJobProvider`);
  }
  getCurrentProviderJobs():Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/job/getCurrentProviderJobs`);
  }
  getJobById(jobId:string):Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/job/job/${jobId}`);
  }
  createJobPost(jobInfo:Job):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/job/createJob`,jobInfo);
  }
  updateNewAppCount(jobSeekerId:string,jobId:string){
    this.httpClient.patch(`${this.baseUrl}/jobapplicant/updateNewAppCount`,{
      jobSeekerId:jobSeekerId,
      jobId:jobId
    }).subscribe({
      next:(res)=>{
        console.log(res);
      },
      error:(err)=>{
        console.log(err)
      }
    });
  }
  updateJobStatus(status:string,jobId:string):Observable<any>{
    return this.httpClient.put(`${this.baseUrl}/job/updateJobStatus?status=${status}`,{
     jobId: jobId
    });
  }
  updateSeekerStatus(status:string,jobSeekerUserId:string):Observable<any>{
    return this.httpClient.put(`${this.baseUrl}/jobapplicant/updateSeekerStatus?status=${status}`,{
      jobSeekerUserId:jobSeekerUserId
    })
  }
  deleteJobPost(jobId:string):Observable<any>{
    return this.httpClient.delete(`${this.baseUrl}/job/deleteJob/${jobId}`);
  }
  editJobPost(jobId:string,jobInfo:Job):Observable<any>{
    return this.httpClient.put(`${this.baseUrl}/job/editJob/${jobId}`,jobInfo);
  }
  checkUserProvider():Observable<any>{
      return this.httpClient.get(`${this.baseUrl}/jobprovider/checkProvider`);
  }
  getJobSeekerById(jobSeekerId:string):Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/jobseeker/getJobSeeker/${jobSeekerId}`)
  }
}
