import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import type { ScreenProps } from '../../app/screen'
import { addDays, breakOn, isoDate, monday, myClasses, parseDate, sameDay, sessionsOn, weekday } from '../../timetable/schedule'
import { ClassCard } from '../../shared/components/ClassCard'
import { Head } from '../../shared/components/Head'
import { WeekGrid } from './WeekGrid'

export function Schedule({ data, profile, now, next }: ScreenProps) {
  // Open on today, or on the next day with classes when today is outside the term or in a break
  const [day, setDay] = useState(() => {
    const today = addDays(now, 0)
    return sessionsOn(data, myClasses(data, profile), today).length || !next[0] ? today : addDays(next[0].start, 0)
  })
  const classes = myClasses(data, profile)
  const from = monday(day)
  const weekend = classes.some((c) => c.day > 5)
  const week = Array.from({ length: weekend ? 7 : 5 }, (_, i) => addDays(from, i)).map((date) => ({ date, sessions: sessionsOn(data, classes, date) }))
  const chosen = week.find((d) => sameDay(d.date, day)) ?? week[0]
  const short = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-GB', o)
  const lastDay = week.at(-1)!.date
  const pause = breakOn(data, chosen.date)
  const half = isoDate(from) <= data.term.firstHalfEnds ? 'First half' : 'Second half'

  const atStart = from <= monday(parseDate(data.term.start))
  const atEnd = addDays(from, 7) > parseDate(data.term.end)

  return (
    <>
      <div className="weekhead">
      <Head over={data.term.label} title={`${short(from, { day: 'numeric', month: 'short' })} to ${short(lastDay, { day: 'numeric', month: 'short' })}`}
        action={<button className="pill" onClick={() => setDay(addDays(now, 0))}>Today</button>}>
        {half} of semester {profile.semester}, group {profile.group}
      </Head>
      <div className="strip">
        <button onClick={() => setDay(addDays(day, -7))} disabled={atStart} aria-label="Previous week"><ChevronLeft /></button>
        <div className="days">
          {week.map(({ date, sessions }) => (
            <button key={+date} aria-pressed={sameDay(date, chosen.date)} className={sameDay(date, now) ? 'today' : ''} onClick={() => setDay(date)}
              aria-label={`${short(date, { weekday: 'long', day: 'numeric', month: 'long' })}, ${sessions.length} ${sessions.length === 1 ? 'class' : 'classes'}`}>
              <span>{short(date, { weekday: 'short' })}</span><strong>{date.getDate()}</strong><i className={sessions.length ? 'on' : ''} />
            </button>
          ))}
        </div>
        <button onClick={() => setDay(addDays(day, 7))} disabled={atEnd} aria-label="Next week"><ChevronRight /></button>
      </div>
      </div>

      <div className="stack day">
        {chosen.sessions.map((s) => <ClassCard key={s.item.id} data={data} session={s} now={now} />)}
        {!chosen.sessions.length && <div className="card empty"><h3>{pause ? pause.name : 'No classes'}</h3><p>{short(chosen.date, { weekday: 'long', day: 'numeric', month: 'long' })} is free.</p></div>}
      </div>

      <WeekGrid data={data} week={week} now={now} />
      <p className="note legend"><i className="online" />Zoom<i className="campus" />On campus{weekday(now) > 5 && !weekend ? '. No weekend classes in your group.' : ''}</p>
    </>
  )
}
