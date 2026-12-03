import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Education, WorkExperience } from '../models/jobseeker';

@Injectable({
  providedIn: 'root',
})
export class JobseekerService {
  private readonly httpClient = inject(HttpClient);
  baseUrl:string = 'http://localhost:8080';
  createJobSeeker(jobSeekerInfo:any):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/jobseeker/create`,jobSeekerInfo);
  }
  getJobSeeker():Observable<any>{
    return this.httpClient.get(`${this.baseUrl}/jobseeker/getJobSeeker`);
  }
  applyForJob(jobId:string,answers?:{questionId:string,questionTitle:string,answer:any}):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/jobapplicant/apply`,{
      jobId:jobId,
      answers:answers
    })
  }
  editJobSeeker(FieldToEdit:any):Observable<any>{
    return this.httpClient.put(`${this.baseUrl}/jobseeker/edit`,FieldToEdit);
  }
  addWorkExp(experience:WorkExperience):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/jobseeker/addWorkExp`,experience)
  }
  addEducation(education:Education):Observable<any>{
    return this.httpClient.post(`${this.baseUrl}/jobseeker/addEducation`,education);
  }
  checkUserSeeker():Observable<any>{
     return this.httpClient.get(`${this.baseUrl}/jobseeker/checkSeeker`);
  }

}
