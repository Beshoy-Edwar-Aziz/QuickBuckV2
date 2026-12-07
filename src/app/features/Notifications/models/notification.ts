import { JobProvider } from "../../jobprovider/models/jobprovider"

export interface Notification {
  _id: string
  type: string
  user: string
  job: Job
  application: Application
  message: string
  read: boolean
  createdAt: string
  updatedAt: string
  jP:JobProvider[]
}

export interface Job {
  _id: string
  title: string
  description: string
  postedBy: string
  status: string
  requiredSkills: string[]
  questions: Question[]
  createdAt: string
  updatedAt: string
}

export interface Question {
  questionTitle: string
  questionType: string
  options: any[]
  required: boolean
  _id: string
}

export interface Application {
  _id: string
  job: string
  applicant: string
  status: string
  readAt: string
  answers: Answer[]
  resume: Resume
  createdAt: string
  updatedAt: string
}

export interface Answer {
  questionId: string
  questionTitle: string
  answer: string
  _id: string
}

export interface Resume {
  fileUrl: string
  fileName: string
  uploadedAt: string
  _id: string
}
