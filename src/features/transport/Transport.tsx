import { Building2, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import type { ScreenProps } from '../../app/screen'
import { campusOf, leaveAt, relativeDay, ROOM_BUFFER, time } from '../../timetable/schedule'
import { Head } from '../../shared/components/Head'
import { routes } from './routes'

export function Transport({ data, settings, update, next, now }: ScreenProps) {
  const session = next.find((s) => s.item.mode === 'campus' && s.start > now)
  const [prefix, setPrefix] = useState((session && campusOf(data, session.item)?.prefix) ?? data.campuses[0].prefix)
  const campus = data.campuses.find((c) => c.prefix === prefix)!
  const target = next.find((s) => s.start > now && campusOf(data, s.item)?.prefix === prefix)
  const links = routes(campus.address, settings.address)
  return (
    <>
      <Head over="Transport" title="Your commute">{data.campuses.map((c) => `Rooms starting with ${c.prefix} are at ${c.name}.`).join(' ')}</Head>
      <div className="segments" role="group" aria-label="Campus">
        {data.campuses.map((c) => <button key={c.prefix} aria-pressed={c.prefix === prefix} onClick={() => setPrefix(c.prefix)}>{c.name}</button>)}
      </div>
      <div className="columns">
        <div className="stack">
          <section className="next leave">
            <p>{target ? `${relativeDay(target.start, now)}, ${target.item.title}` : `Nothing left at ${campus.name} this term`}</p>
            {target && (settings.tripMinutes > 0
              ? <><p className="count">{time(leaveAt(target.start, settings.tripMinutes))}</p><p>is when to leave. {settings.tripMinutes} minutes of travel, {ROOM_BUFFER} to find {target.item.room}, class at {time(target.start)}.</p></>
              : <><h2>Class starts at {time(target.start)}</h2><p>Set your trip time to see when to leave.</p></>)}
          </section>
          <section className="card fields">
            <label className="wide" htmlFor="trip">Trip time <output htmlFor="trip">{settings.tripMinutes ? `${settings.tripMinutes} min` : 'Not set'}</output></label>
            <input className="wide" id="trip" type="range" min="0" max="120" step="5" value={settings.tripMinutes} onChange={(e) => update({ tripMinutes: +e.target.value })} />
            <label className="wide">Home address <small>Optional. Saved in this browser and passed on only when you open a route.</small>
              <input id="address" value={settings.address} onChange={(e) => update({ address: e.target.value })} placeholder="Street, city" autoComplete="street-address" /></label>
          </section>
        </div>
        <div className="stack">
          <section className="card line"><Building2 aria-hidden="true" /><div><h3>{campus.name}</h3><p>{campus.address}</p></div></section>
          <section className="card list"><h2>Open the route</h2>
            {links.map((l) => <a key={l.name} className="item" href={l.href} target="_blank" rel="noreferrer"><p><strong>{l.name}</strong><span>{l.hint}</span></p><ExternalLink aria-hidden="true" /></a>)}
            <p className="note">{settings.address.trim() ? 'Routes start at your home address.' : 'Without a home address, most maps start from where you are.'}</p>
          </section>
        </div>
      </div>
    </>
  )
}
