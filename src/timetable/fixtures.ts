import type { Profile, Settings } from '../shared/profile'
import type { ClassItem, Timetable } from './types'

/** A small made-up term, so the tests do not depend on the real timetable */
const item = (id: string, change: Partial<ClassItem>): ClassItem => ({
  id, title: 'Databases II', teacher: 'M. Example', type: 'lecture', groups: ['AI V'], day: 1, start: '09:50', end: '11:30',
  dates: ['2026-10-05', '2026-10-12', '2027-01-11'], mode: 'online', room: null, note: null, ...change,
})

export const data: Timetable = {
  term: { label: 'Winter 2026/2027', start: '2026-10-05', end: '2027-01-29' },
  breaks: [{ name: 'Winter break', from: '2026-12-24', to: '2027-01-08' }],
  campuses: [{ prefix: 'R', name: 'Rejtana', address: 'ul. Rejtana 16, 02-516 Warszawa' }],
  semesters: [{
    id: 'AI V', field: 'Computer Engineering', number: 5,
    choices: [
      { label: 'Major', options: [{ group: 'AI V AP', label: 'Application Programming' }] },
      { label: 'Laboratory group', options: [{ group: 'AI V A', label: 'A' }, { group: 'AI V B', label: 'B' }] },
    ],
  }],
  classes: [
    item('lecture', {}),
    item('lab-a', { title: 'Software Engineering', type: 'laboratory', groups: ['AI V A'], day: 2, dates: ['2026-10-06', '2026-10-13'], mode: 'campus', room: 'R 14 A' }),
    item('lab-b', { title: 'Software Engineering', type: 'laboratory', groups: ['AI V B'], day: 2, dates: ['2026-10-06'], mode: 'campus', room: 'R 15' }),
  ],
}
export const jane: Profile = { firstName: 'Jane', lastName: 'Fox', studentId: '', groups: ['AI V', 'AI V A', 'AI V AP'], meetings: { lecture: { url: 'https://zoom.us/j/1?pwd=x', code: '42' } } }
export const settings: Settings = { address: '', tripMinutes: 35, reminders: true, onlineLead: 20, campusLead: 60, theme: 'system' }
