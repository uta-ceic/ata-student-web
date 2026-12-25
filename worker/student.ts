export interface Meeting { url: string; code: string | null }

/** What the private store holds: groups by student number, and Zoom links by class */
export interface Private {
  students: Record<string, string[]>
  meetings: Record<string, Meeting & { groups: string[] }>
}

export interface Student { groups: string[]; meetings: Record<string, Meeting> }

/** The groups of one student and the Zoom links of those groups. Nothing about anyone else. */
export function findStudent(data: Private, number: string): Student | null {
  if (!Object.hasOwn(data.students, number)) return null
  const groups = data.students[number]
  const meetings: Student['meetings'] = {}
  for (const [id, m] of Object.entries(data.meetings)) {
    if (m.groups.some((g) => groups.includes(g))) meetings[id] = { url: m.url, code: m.code }
  }
  return { groups, meetings }
}
