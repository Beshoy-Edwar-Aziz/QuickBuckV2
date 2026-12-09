export interface Interview {
  _id: string
  job: Job
  application: string
  jobSeeker: JobSeeker
  jobProvider: JobProvider
  scheduledAt: string
  durationMinutes: number
  status: string
  roomName: string
  createdAt: string
  updatedAt: string
}

export interface Job {
  _id: string
  title: string
}

export interface JobSeeker {
  _id: string
}

export interface JobProvider {
  _id: string
}
