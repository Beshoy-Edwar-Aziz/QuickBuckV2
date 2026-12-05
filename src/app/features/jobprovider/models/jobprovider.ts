export interface JobProvider {
  _id: string
  user: string
  imgProfile: {
    url:string,
    publicId:string
  }
  companyName: string
  website: string
  companySize: string
  __v: number
}
