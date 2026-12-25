import type { Break, Campus, ClassItem, GroupChoice, Session, Timetable } from './types'

export const DAY = 86_400_000

export function parseDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export function isoDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}
export function addDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
}
export const weekday = (d: Date) => d.getDay() || 7
export const monday = (d: Date) => addDays(d, 1 - weekday(d))
export const sameDay = (a: Date, b: Date) => isoDate(a) === isoDate(b)

function at(date: Date, time: string): Date {
  const [h, m] = time.split(':').map(Number)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m)
}

export function myClasses(data: Timetable, p: GroupChoice): ClassItem[] {
  return data.classes.filter(
    (c) => c.programmes.includes(p.programme) && c.semester === p.semester && (c.group === null || c.group === p.group),
  )
}

export function breakOn(data: Timetable, date: Date): Break | undefined {
  const iso = isoDate(date)
  return data.breaks.find((b) => iso >= b.from && iso <= b.to)
}

export function sessionsOn(data: Timetable, classes: ClassItem[], date: Date): Session[] {
  const iso = isoDate(date)
  const { start, end, firstHalfEnds } = data.term
  if (iso < start || iso > end || breakOn(data, date)) return []
  const half = iso <= firstHalfEnds ? 'first' : 'second'
  return classes
    .filter((c) => c.day === weekday(date) && (c.span === 'whole' || c.span === half))
    .map((item) => ({ item, start: at(date, item.start), end: at(date, item.end) }))
    .sort((a, b) => +a.start - +b.start)
}

/** Sessions that have not ended yet, soonest first */
export function upcoming(data: Timetable, classes: ClassItem[], now: Date, limit = 1): Session[] {
  const found: Session[] = []
  const last = parseDate(data.term.end)
  const first = parseDate(data.term.start)
  let day = addDays(now, 0)
  if (day < first) day = first
  for (; day <= last && found.length < limit; day = addDays(day, 1)) {
    found.push(...sessionsOn(data, classes, day).filter((s) => s.end > now))
  }
  return found.slice(0, limit)
}

export function campusOf(data: Timetable, item: ClassItem): Campus | undefined {
  return item.room ? data.campuses.find((c) => item.room!.startsWith(c.prefix)) : undefined
}

export function countdown(ms: number): string {
  const min = Math.max(0, Math.ceil(ms / 60_000))
  if (min < 60) return `${min} min`
  const h = Math.floor(min / 60)
  if (h < 24) return `${h}h ${min % 60}m`
  return `${Math.floor(h / 24)}d ${h % 24}h`
}

export const time = (d: Date) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
export const longDate = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
export function relativeDay(d: Date, now: Date): string {
  if (sameDay(d, now)) return 'Today'
  if (sameDay(d, addDays(now, 1))) return 'Tomorrow'
  return longDate(d)
}

/** Leave this long before class: the trip plus ten minutes to find the room */
export const ROOM_BUFFER = 10
export const leaveAt = (start: Date, trip: number) => new Date(+start - (trip + ROOM_BUFFER) * 60_000)
