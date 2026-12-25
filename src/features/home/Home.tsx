import { BellOff, ChevronRight, MessageCircle, Snowflake, TrainFront } from 'lucide-react'
import type { ScreenProps } from '../../app/screen'
import { breakOn, countdown, leaveAt, myClasses, relativeDay, sameDay, sessionsOn, time } from '../../timetable/schedule'
import { ClassCard } from '../../shared/components/ClassCard'
import { Head } from '../../shared/components/Head'
import { JoinZoom } from '../../shared/components/JoinZoom'
import { Place } from '../../shared/components/Place'
import { TYPE } from '../../timetable/labels'

export function Home({ data, profile, settings, now, next, openMomo }: ScreenProps) {
  const h = now.getHours()
  const hello = h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
  const programme = data.programmes.find((p) => p.id === profile.programme)!
  const today = sessionsOn(data, myClasses(data, profile), now)
  const first = next[0]
  const live = first && first.start <= now
  const pause = breakOn(data, now)
  const campus = next.find((s) => s.item.mode === 'campus' && s.start > now)
  const later = next.filter((s) => s !== first && !sameDay(s.start, now)).slice(0, 4)

  return (
    <>
      <Head over={now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} title={`${hello}, ${profile.firstName}`}>
        {programme.name}, {programme.semesters.find((s) => s.id === profile.semester)?.year}
      </Head>
      <div className="columns">
        <div className="stack">
          {first ? (
            <section className="next">
              <p className="row"><span>{live ? 'On now' : relativeDay(first.start, now)}</span><Place data={data} session={first} /></p>
              <h2>{first.item.title}</h2>
              <p className="count">{countdown(+(live ? first.end : first.start) - +now)}</p>
              <p>{live ? 'until it ends' : 'until it starts'}</p>
              {live && <progress max={+first.end - +first.start} value={+now - +first.start} aria-label="Class progress" />}
              <p className="chips"><span>{time(first.start)}–{time(first.end)}</span><span>{TYPE[first.item.type]}</span>{first.item.teacher && <span>{first.item.teacher}</span>}</p>
              <JoinZoom session={first} />
            </section>
          ) : (
            <section className="next"><h2>The term is over</h2><p>New classes show up here when the next timetable is published.</p></section>
          )}
          {today.length > 0 && <h2 className="title">Today</h2>}
          {today.map((s) => <ClassCard key={s.item.id} data={data} session={s} now={now} />)}
          {!today.length && (pause
            ? <div className="card line"><Snowflake aria-hidden="true" /><div><h3>{pause.name}</h3><p>Until {relativeDay(new Date(`${pause.to}T00:00`), now)}. Enjoy it.</p></div></div>
            : <div className="card line"><Snowflake aria-hidden="true" /><div><h3>No classes today</h3><p>Your next day is below.</p></div></div>)}
        </div>
        <div className="stack">
          {campus && (
            <a className="card line" href="#transport"><TrainFront aria-hidden="true" /><div>
              <h3>{settings.tripMinutes ? `Leave at ${time(leaveAt(campus.start, settings.tripMinutes))}` : 'Set your trip time'}</h3>
              <p>{relativeDay(campus.start, now)}, {campus.item.title} in {campus.item.room}</p></div><ChevronRight className="go" aria-hidden="true" /></a>
          )}
          {!settings.reminders && (
            <a className="card line warn" href="#reminders"><BellOff aria-hidden="true" /><div><h3>Reminders are off</h3><p>Get an alert before online and campus classes.</p></div><ChevronRight className="go" aria-hidden="true" /></a>
          )}
          <button className="card line" onClick={openMomo}><MessageCircle aria-hidden="true" /><div><h3>Ask Momo</h3><p>Rooms, teachers, free days, when to leave.</p></div><ChevronRight className="go" aria-hidden="true" /></button>
          {later.length > 0 && (
            <section className="card list"><h2>Coming up</h2>
              {later.map((s) => <div key={`${s.item.id}${+s.start}`} className="item"><p><strong>{s.item.title}</strong><span>{s.item.mode === 'online' ? 'Zoom' : s.item.room}</span></p><time>{s.start.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}<span>{time(s.start)}</span></time></div>)}
            </section>
          )}
        </div>
      </div>
    </>
  )
}
