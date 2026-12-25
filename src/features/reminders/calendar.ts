import { addDays, campusOf, isoDate, myClasses, parseDate, sessionsOn } from '../../timetable/schedule'
import type { Profile, Settings } from '../../shared/profile'
import type { Session, Timetable } from '../../timetable/types'

const esc = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')
const stamp = (d: Date) => `${isoDate(d).replaceAll('-', '')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`

/** Calendar lines may hold 75 bytes; longer ones continue after a space */
function fold(line: string): string {
  const out: string[] = []
  let part = ''
  let bytes = 0
  for (const ch of line) {
    const size = new TextEncoder().encode(ch).length
    if (bytes + size > 74) {
      out.push(part)
      part = ' '
      bytes = 1
    }
    part += ch
    bytes += size
  }
  return [...out, part].join('\r\n')
}

const ZONE = `BEGIN:VTIMEZONE
TZID:Europe/Warsaw
BEGIN:STANDARD
DTSTART:19701025T030000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
TZOFFSETFROM:+0200
TZOFFSETTO:+0100
TZNAME:CET
END:STANDARD
BEGIN:DAYLIGHT
DTSTART:19700329T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
TZOFFSETFROM:+0100
TZOFFSETTO:+0200
TZNAME:CEST
END:DAYLIGHT
END:VTIMEZONE`.split('\n')

/** The whole term as a calendar file, with an alarm on every class */
export function buildCalendar(data: Timetable, profile: Profile, settings: Settings, now = new Date()): string {
  const classes = myClasses(data, profile)
  const sessions: Session[] = []
  const last = parseDate(data.term.end)
  for (let d = parseDate(data.term.start); d <= last; d = addDays(d, 1)) sessions.push(...sessionsOn(data, classes, d))
  const created = now.toISOString().replace(/[-:]|\.\d+/g, '')

  const events = sessions.flatMap(({ item, start, end }) => {
    const campus = campusOf(data, item)
    return [
      'BEGIN:VEVENT',
      `UID:${item.id}-${isoDate(start)}@ata-student`,
      `DTSTAMP:${created}`,
      `DTSTART;TZID=Europe/Warsaw:${stamp(start)}`,
      `DTEND;TZID=Europe/Warsaw:${stamp(end)}`,
      `SUMMARY:${esc(`${item.title} (${item.type})`)}`,
      `LOCATION:${esc(item.mode === 'online' ? 'Zoom' : [item.room, campus?.address].filter(Boolean).join(', '))}`,
      ...(item.teacher ? [`DESCRIPTION:${esc(item.teacher)}`] : []),
      ...(item.zoom ? [`URL:${item.zoom}`] : []),
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(item.title)}`,
      `TRIGGER:-PT${item.mode === 'online' ? settings.onlineLead : settings.campusLead}M`,
      'END:VALARM',
      'END:VEVENT',
    ]
  })
  return (
    ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UTA CEIC//ATA Student//EN', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:ATA ${data.term.label}`, ...ZONE, ...events, 'END:VCALENDAR']
      .map(fold)
      .join('\r\n') + '\r\n'
  )
}
