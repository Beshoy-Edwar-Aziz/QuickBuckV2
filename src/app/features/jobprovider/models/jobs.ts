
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
    questions:Questions[],
    category: string
  jobType: string
  workMode: string
  location: string
  salaryMin: number
  salaryMax: number
  salaryCurrency: string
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
  jobSeeker:JobSeeker,
  status:string,
  appliedAt:Date,
  appId:string,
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
export interface JobSeeker{
  _id:string,
    user:string,
    imgProfile:{
      url:string,
      publicId:string
    },
    resume:{
      url:string,
      publicId:string
    },
    skills:[string],
    jobTitle:string,
    yearsOfExp:string,
    address:string,
    age:number,
    fullName:string,
    viewCount:number,
    about:string
}
