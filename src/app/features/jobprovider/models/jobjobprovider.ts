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
  requiredSkills:string[]
}

export interface jobProvider{
  companyName: string,
  companySize :string,
  imgProfile:string,
  user: string,
  website:string,
  _id: string
}
