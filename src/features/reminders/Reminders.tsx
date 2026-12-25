import { CalendarPlus } from 'lucide-react'
import { useState } from 'react'
import type { ScreenProps } from '../../app/screen'
import { buildCalendar } from './calendar'
import { relativeDay, time } from '../../timetable/schedule'
import { Head } from '../../shared/components/Head'

export function Reminders({ data, profile, settings, update, next, now }: ScreenProps) {
  const [blocked, setBlocked] = useState(false)
  const toggle = async () => {
    if (settings.reminders) return update({ reminders: false })
    let answer: NotificationPermission = 'denied'
    try { answer = await Notification.requestPermission() } catch { /* not supported here */ }
    setBlocked(answer !== 'granted')
    if (answer === 'granted') update({ reminders: true })
  }
  const save = () => {
    const url = URL.createObjectURL(new Blob([buildCalendar(data, profile, settings)], { type: 'text/calendar' }))
    Object.assign(document.createElement('a'), { href: url, download: 'ata-timetable.ics' }).click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const lead = (online: boolean) => (online ? settings.onlineLead : settings.campusLead)
  const queue = next.map((s) => ({ s, at: new Date(+s.start - lead(s.item.mode === 'online') * 60_000) })).filter((x) => x.at > now).slice(0, 6)

  return (
    <>
      <Head over="Reminders" title="Class reminders">Online classes and campus classes can have different lead times.</Head>
      <div className="columns">
        <div className="stack">
          <section className="card feature">
            <h2>Put the timetable in your calendar</h2>
            <p>The most reliable way: your phone rings even when this page is closed. The file covers the whole term, with an alarm on every class.</p>
            <button className="primary" onClick={save}><CalendarPlus aria-hidden="true" />Download calendar file</button>
          </section>
          <section className="card">
            <div className="switch"><div><h3 id="alerts">Browser alerts</h3><p>Only while ATA Student is open in a tab.</p></div>
              <button role="switch" aria-checked={settings.reminders} aria-labelledby="alerts" onClick={toggle}><i /></button></div>
            {blocked && <p className="error">Your browser is blocking notifications for this site. Allow them in the site settings, or use the calendar file.</p>}
          </section>
          <section className="card fields">
            <label>Online classes
              <select value={settings.onlineLead} onChange={(e) => update({ onlineLead: +e.target.value })}>{[5, 10, 20, 30, 60].map((m) => <option key={m} value={m}>{m} min before</option>)}</select></label>
            <label>Campus classes
              <select value={settings.campusLead} onChange={(e) => update({ campusLead: +e.target.value })}>{[30, 45, 60, 90, 120].map((m) => <option key={m} value={m}>{m} min before</option>)}</select></label>
          </section>
        </div>
        <section className="card list"><h2>Next reminders</h2>
          {queue.map(({ s, at }) => <div className="item" key={`${s.item.id}${+s.start}`}><p><strong>{s.item.title}</strong><span>{s.item.mode === 'online' ? 'Zoom' : s.item.room} at {time(s.start)}</span></p><time>{relativeDay(at, now).replace(/^(\w{3})\w*day (\d+ \w{3})\w*$/, '$1 $2')}<span>{time(at)}</span></time></div>)}
          {!queue.length && <p className="note">Nothing left this term.</p>}
        </section>
      </div>
    </>
  )
}
