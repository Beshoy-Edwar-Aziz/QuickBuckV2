export interface Jobseeker {
  _id:string,
  user:User,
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
export interface User{
  email:string
}

export interface WorkExperience{
  _id:string,
  jobSeeker:string,
  companyName:string,
  companyLocation:string,
  position:string,
  from:Date,
  to:Date|string,
  responsibilty:string
}
export interface Education{
  _id:string,
  jobSeeker:string,
  university:string,
  gpa:number,
  totalGpa:number,
  degree:string,
  startYear:number,
  endYear:number,
  field:string
}
