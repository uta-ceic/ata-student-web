import type { CSSProperties } from 'react'
import { Place } from '../../shared/components/Place'
import { breakOn, sameDay, time } from '../../timetable/schedule'
import type { Session, Timetable } from '../../timetable/types'

/** Classes that overlap share the width of the day */
function side(s: Session, day: Session[]): CSSProperties {
  const clash = day.filter((o) => o.start < s.end && s.start < o.end)
  return { '--lanes': clash.length, '--lane': clash.indexOf(s) } as CSSProperties
}

export interface Day { date: Date; sessions: Session[] }

/** The whole week on a time grid. Shown on wide screens only, see schedule.css. */
export function WeekGrid({ data, week, now }: { data: Timetable; week: Day[]; now: Date }) {
  const all = week.flatMap((d) => d.sessions)
  const open = Math.min(9, ...all.map((s) => s.start.getHours()))
  const close = Math.max(16, ...all.map((s) => s.end.getHours() + (s.end.getMinutes() ? 1 : 0)))
  const hour = (d: Date) => d.getHours() + d.getMinutes() / 60
  const pos = (s: Session) => ({ '--from': hour(s.start) - open, '--long': hour(s.end) - hour(s.start) }) as CSSProperties
  const weekday = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short' })

  return (
    <div className="week card" style={{ '--hours': close - open, '--cols': week.length } as CSSProperties}>
      <div className="hours" aria-hidden="true">{Array.from({ length: close - open + 1 }, (_, i) => <span key={i} style={{ '--from': i } as CSSProperties}>{open + i}:00</span>)}</div>
      {week.map(({ date, sessions }) => (
        <section key={+date} className={sameDay(date, now) ? 'col today' : 'col'}>
          <h2>{weekday(date)} <strong>{date.getDate()}</strong></h2>
          <div className="lane">
            {breakOn(data, date) && <p className="off">{breakOn(data, date)!.name}</p>}
            {sessions.map((s) => (
              <article key={s.item.id} className={`block ${s.item.mode}`} style={{ ...pos(s), ...side(s, sessions) }}>
                <h3>{s.item.title}</h3><p>{time(s.start)}–{time(s.end)}</p><Place data={data} session={s} />
              </article>
            ))}
            {sameDay(date, now) && hour(now) > open && hour(now) < close && <i className="nowline" style={{ '--from': hour(now) - open } as CSSProperties} />}
          </div>
        </section>
      ))}
    </div>
  )
}
