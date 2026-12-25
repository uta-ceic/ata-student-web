import type { Membership } from '../timetable/types'

export interface Profile extends Membership {
  firstName: string
  lastName: string
  /** Empty when the student chose their groups by hand */
  studentId: string
  /** The day the number was last looked up */
  checked?: string
}

export interface Settings {
  address: string
  tripMinutes: number
  reminders: boolean
  onlineLead: number
  campusLead: number
  theme: 'system' | 'light' | 'dark'
}
