export interface Jobjobprovider {
  jobs: [Job],
  total:number
}
export interface Job{
  _id:string,
  createdAt:Date,
  updatedAt:Date,
  description:string,
  title:string,
  postedBy:string,
  jobProvider: jobProvider[],
  requiredSkills:string[],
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
export interface jobProvider{
  companyName: string,
  companySize :string,
  imgProfile:{
    url:string,
    publicId:string
  },
  user: string,
  website:string,
  _id: string
}
