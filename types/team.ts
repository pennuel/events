export interface  Team {
  _id: string
  teamName: string
  teamCode: string
  members: TeamMember[]
  project: Project
  status: boolean
  createdAt: Date
  eventId: string
  createdBy: string
}


export interface TeamMember {
  thinkId: string,
  role: "owner" | "member"
}



export interface Project {
  projectName: string
  description: string
  justification: string
  imageUrl: string
  githubRepo?: string
  youtubeLink?: string
  submittedAt?: Date
  
  createdStatus: boolean
  submittedStatus: boolean
  createdBy: string
  lastUpdatedBy: string
}
