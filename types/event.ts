export interface EventInfo {
  title: string
  start: string
  end: string
  topic: string
  open: boolean
  type: string
}

export interface Presenter {
  name: string
  avatar: string
  company?: {
    name: string
    logo: string
  }
}

export interface ScheduleEntry {
  id: string
  startTime: string
  duration: number
  title: string
  presenters: Presenter[]
  recordingUrl?: string
}

export interface Partner {
  id: string
  name: string
  logo: string
  description: string
}

export interface Prize {
  id: string
  title: string
  description: string
  value: string
}

export interface Speaker {
  id: string
  name: string
  avatar: string
  role: string
  company: string
}

export interface EventData {
  eventInfo: EventInfo
  schedule: ScheduleEntry[]
  partners: Partner[]
  speakers: Speaker[]
  prizes: Prize[] 
}










