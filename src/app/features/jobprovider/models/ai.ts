export interface AI {
  aiSummary: AiSummary
  cached: boolean
}

export interface AiSummary {
  summary: string
  strengths: string[]
  gapsOrFlags: string[]
  suggestedInterviewQuestion: string
  generatedAt: string
}
