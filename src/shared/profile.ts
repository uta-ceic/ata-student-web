import type { GroupChoice } from '../timetable/types'

export interface Profile extends GroupChoice {
  firstName: string
  lastName: string
  studentId: string
}

export interface Settings {
  address: string
  tripMinutes: number
  reminders: boolean
  onlineLead: number
  campusLead: number
  theme: 'system' | 'light' | 'dark'
}
