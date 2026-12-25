export type ClassType = 'lecture' | 'exercise' | 'laboratory' | 'project'

export interface Meeting { url: string; code: string | null }

export interface ClassItem {
  id: string
  title: string
  teacher: string | null
  type: ClassType
  /** Anyone in one of these groups attends. "AI V" is the whole semester, "AI V A" a part of it */
  groups: string[]
  /** 1 = Monday … 7 = Sunday */
  day: number
  start: string
  end: string
  /** Every date the class takes place, as 2026-10-05 */
  dates: string[]
  mode: 'online' | 'campus'
  room: string | null
  /** Something in the official schedule that needs care */
  note: string | null
  /** Only for students who used their number. Never part of the public timetable */
  zoom?: Meeting
}

export interface Choice { label: string; options: { group: string; label: string }[] }
export interface Semester { id: string; field: string; number: number; choices: Choice[] }
export interface Campus { prefix: string; name: string; address: string }
export interface Break { name: string; from: string; to: string }

export interface Timetable {
  term: { label: string; start: string; end: string }
  breaks: Break[]
  campuses: Campus[]
  semesters: Semester[]
  classes: ClassItem[]
}

/** One class on one date */
export interface Session { item: ClassItem; start: Date; end: Date }

/** The part of a student's profile that decides which classes are theirs */
export interface Membership { groups: string[]; meetings: Record<string, Meeting> }
