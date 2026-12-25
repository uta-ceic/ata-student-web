import { readFileSync } from 'node:fs'
import type { Profile, Settings } from '../shared/profile'
import type { Timetable } from './types'

/** What the tests share: the bundled timetable and one student */
export const data: Timetable = JSON.parse(readFileSync('public/data/timetable.json', 'utf8'))
export const jane: Profile = { firstName: 'Jane', lastName: 'Fox', studentId: '12345', programme: 'application-programming', semester: 'V', group: 'A' }
export const settings: Settings = { address: '', tripMinutes: 35, reminders: true, onlineLead: 20, campusLead: 60, theme: 'system' }
