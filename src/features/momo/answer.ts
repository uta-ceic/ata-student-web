import { addDays, campusOf, countdown, leaveAt, myClasses, relativeDay, sameDay, sessionsOn, time, upcoming, breakOn } from '../../timetable/schedule'
import type { Profile, Settings } from '../../shared/profile'
import type { Session, Timetable } from '../../timetable/types'

export function suggestions(data: Timetable, profile: Profile): string[] {
  const lab = myClasses(data, profile).find((c) => c.type !== 'lecture')
  return ['What is my next class?', 'What do I have tomorrow?', 'When should I leave?', ...(lab ? [`Who teaches ${lab.title}?`] : [])]
}

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
const STOP = new Set(['what', 'when', 'where', 'which', 'does', 'teaches', 'teacher', 'lecturer', 'room', 'class', 'classes', 'have', 'with', 'about', 'and', 'the', 'who', 'is', 'my'])

/**
 * Momo answers from the timetable that is already on the device.
 * No text leaves the browser and no language model is involved.
 */
export function ask(question: string, data: Timetable, profile: Profile, settings: Settings, now = new Date()): string {
  const q = question.toLowerCase()
  const classes = myClasses(data, profile)
  const [next] = upcoming(classes, now)
  const place = (s: Session) => (s.item.mode === 'online' ? 'on Zoom' : `in ${s.item.room}, ${campusOf(data, s.item)?.name ?? 'campus'}`)
  const line = (s: Session) => `${time(s.start)}–${time(s.end)}  ${s.item.title}, ${place(s)}`

  const describeDay = (date: Date) => {
    const list = sessionsOn(classes, date)
    const name = relativeDay(date, now)
    if (list.length) return `${name}:\n${list.map(line).join('\n')}`
    const pause = breakOn(data, date)
    return pause ? `${name} is free: ${pause.name.toLowerCase()}.` : `${name} is free. No classes.`
  }

  if (/leave|commute|travel|trip/.test(q)) {
    const session = upcoming(classes, now, 40).find((s) => s.item.mode === 'campus')
    if (!session) return 'You have no more classes on campus this term.'
    if (!settings.tripMinutes) return `Your next class on campus is ${session.item.title}, ${relativeDay(session.start, now).toLowerCase()} at ${time(session.start)}. Set your trip time in Transport and I can tell you when to leave.`
    return `Leave at ${time(leaveAt(session.start, settings.tripMinutes))} (${relativeDay(session.start, now)}) for ${session.item.title}, ${place(session)}. That counts ${settings.tripMinutes} minutes of travel and 10 to find the room.`
  }
  if (/tomorrow/.test(q)) return describeDay(addDays(now, 1))
  if (/today/.test(q)) return describeDay(now)
  const named = DAYS.findIndex((d) => q.includes(d))
  if (named >= 0) {
    let date = addDays(now, 0)
    while ((date.getDay() || 7) !== named + 1) date = addDays(date, 1)
    return describeDay(date)
  }

  const words = q.match(/[\p{L}]{2,}/gu)?.filter((w) => !STOP.has(w)) ?? []
  const subject = classes.filter((c) => words.some((w) => w.length > 3 && `${c.title} ${c.teacher ?? ''}`.toLowerCase().includes(w)))
  if (subject.length) {
    const kinds = Map.groupBy(subject, (c) => `${c.title} (${c.type})`)
    return [...kinds].map(([name, items]) => {
      const teachers = [...new Set(items.map((c) => c.teacher).filter(Boolean))].join(', ') || 'teacher not listed'
      const [soon] = upcoming(items, now)
      return `${name}: ${teachers}. ${soon ? `Next: ${relativeDay(soon.start, now)} at ${time(soon.start)}, ${place(soon)}.` : 'No more classes this term.'}`
    }).join('\n')
  }
  if (/next|now|zoom|soon/.test(q)) {
    if (!next) return 'No more classes this term.'
    const when = next.start <= now ? `is on now, until ${time(next.end)}` : `starts in ${countdown(+next.start - +now)}`
    return `${next.item.title} ${when}, ${place(next)}. ${sameDay(next.start, now) ? '' : `${relativeDay(next.start, now)} at ${time(next.start)}.`}`.trim()
  }
  if (/address|campus|where|rejtana|olszewska/.test(q)) return data.campuses.map((c) => `Rooms starting with ${c.prefix}: ${c.address}`).join('\n')
  if (/break|holiday|free/.test(q)) return data.breaks.map((b) => `${b.name}: ${b.from}${b.to === b.from ? '' : ` to ${b.to}`}`).join('\n')
  return 'I only know your timetable, your teachers and the two campuses. Try “What do I have on Monday?” or type the name of a subject.'
}
