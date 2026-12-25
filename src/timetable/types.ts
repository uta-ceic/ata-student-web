export type ClassType = 'lecture' | 'exercise' | 'laboratory' | 'project'

export interface ClassItem {
  id: string
  title: string
  teacher: string | null
  type: ClassType
  programmes: string[]
  semester: string
  /** null: the whole semester attends */
  group: string | null
  /** 1 = Monday … 7 = Sunday */
  day: number
  start: string
  end: string
  mode: 'online' | 'campus'
  room: string | null
  zoom: string | null
  /** Which half of the term the class runs in */
  span: 'first' | 'second' | 'whole'
}

export interface Semester { id: string; year: string; groups: string[] }
export interface Programme { id: string; name: string; field: string; semesters: Semester[] }
export interface Campus { prefix: string; name: string; address: string }
export interface Break { name: string; from: string; to: string }

export interface Timetable {
  sample: boolean
  updated: string
  term: { label: string; start: string; firstHalfEnds: string; end: string }
  breaks: Break[]
  campuses: Campus[]
  programmes: Programme[]
  classes: ClassItem[]
}

/** One class on one date */
export interface Session { item: ClassItem; start: Date; end: Date }

/** The part of a student's profile that decides which classes are theirs */
export interface GroupChoice { programme: string; semester: string; group: string }
