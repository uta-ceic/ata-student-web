import type { ClassItem, ClassType, Session, Timetable } from './types'

export const TYPE: Record<ClassType, string> = { lecture: 'Lecture', exercise: 'Exercise', laboratory: 'Laboratory', project: 'Project' }
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

/** "Computer Engineering, semester V" */
export function studies(data: Timetable, groups: string[]): string {
  const mine = data.semesters.filter((s) => groups.includes(s.id))
  const numbers = mine.map((s) => ROMAN[s.number]).join(' and ')
  return `${[...new Set(mine.map((s) => s.field))].join(', ')}, ${mine.length > 1 ? 'semesters' : 'semester'}\u00a0${numbers}`
}

/** "AI V AP" becomes "Application Programming", "AI V 01" becomes "Group 01", "AI V" becomes "Everyone" */
export function groupName(data: Timetable, group: string): string {
  if (data.semesters.some((s) => s.id === group)) return 'Everyone'
  for (const { choices } of data.semesters) for (const { label, options } of choices) {
    const option = options.find((o) => o.group === group)
    if (option) return label === 'Major' ? option.label : label === 'Language course' ? `${option.label} course` : `Group ${option.label}`
  }
  return group
}

export const whoAttends = (data: Timetable, item: ClassItem) => item.groups.map((g) => groupName(data, g)).join(', ')

/** The student's groups that have classes of their own */
export function myGroups(data: Timetable, groups: string[]): string[] {
  return groups.filter((g) => data.semesters.some((s) => s.choices.some((c) => c.options.some((o) => o.group === g)))).map((g) => groupName(data, g))
}

/** "3 of 7", or nothing for a class that takes place once */
export function countOf({ item, start }: Session): string | null {
  const past = item.dates.filter((d) => new Date(`${d}T00:00`) <= start).length
  return item.dates.length > 1 ? `${past} of ${item.dates.length}` : null
}
