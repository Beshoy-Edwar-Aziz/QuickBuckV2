import { Jobseeker } from "../../jobseeker/models/jobseeker"

export interface Jobs {
  jobCount:number,
  jobs: Array<JobArr>,
  applicationCount:number,
  newAppCount:number
}
export interface JobArr {
  _id:string,
    title:string,
    description:string,
    postedBy:User,
    createdAt:Date,
    updatedAt:Date,
    status:string,
    jobCount: [JobCount],
    jobSeeker:[jobSeekerArr],
    questions:Questions[]
}
export interface Questions{
  _id:string,
  questionTitle:string,
  questionType:string,
  required:boolean,
  options:string[]
}
export interface JobCount{
  jobId:string,
  noOfApplicants:number,
  newAppPerJob:number
}
export interface User{
  email:string,
  _id:string
}
export interface Job{
  title:string,
  description:string,
}
export interface jobSeekerArr{
  jobId:string,
  jobSeeker:Jobseeker,
  status:string,
  appliedAt:Date,
  resume:{
    fileUrl:string,
    fileName:string
  },
  answers:[{
    questionId:string,
    questionTitle:string,
    answer:string
  }]
}
