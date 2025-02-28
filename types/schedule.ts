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

export interface ScheduleSection {
  title: string
  dateRange: {
    start: string
    end: string
  }
  entries: ScheduleEntry[]
}

export interface ScheduleData {
  eventDateRange: {
    start: string
    end: string
  }
  sections: ScheduleSection[]
}

