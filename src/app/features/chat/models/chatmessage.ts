export interface ChatMessage {
    _id:string,
    conversationId:string,
    senderId:string,
    text:string,
    createdAt:Date
}
export interface InboxInterface {
  _id: string
  jobSeekerId: string
  jobProviderId: string
  __v: number
  createdAt: string
  updatedAt: string
  lastMessage: string
  lastMessageDate: string
  other: Other
  unread: number
}

export interface Other {
  _id: string
  imgProfile: {
    url:string,
    publicId:string
  }
  fullName: string,
  companyName:string
}
