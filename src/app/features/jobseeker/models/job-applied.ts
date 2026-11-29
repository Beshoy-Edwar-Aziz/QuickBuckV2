import { Job } from "../../jobprovider/models/jobs"

export interface AppliedJob {
  _id: string
  job: Job
  applicant: string
  status: string
  createdAt: string
  updatedAt: string
  __v: number
}
