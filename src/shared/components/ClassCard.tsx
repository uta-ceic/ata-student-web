import { CalendarRange, TriangleAlert, UserRound, UsersRound } from 'lucide-react'
import { countOf, TYPE, whoAttends } from '../../timetable/labels'
import { time } from '../../timetable/schedule'
import type { Session, Timetable } from '../../timetable/types'
import { JoinZoom } from './JoinZoom'
import { Place } from './Place'

export function ClassCard({ data, session, now }: { data: Timetable; session: Session; now: Date }) {
  const { item, start, end } = session
  const state = end <= now ? 'past' : start <= now ? 'live' : ''
  const count = countOf(session)
  return (
    <article className={`card class ${item.mode} ${state}`}>
      <p className="when"><strong>{time(start)}</strong><span>{time(end)}</span>{state === 'live' && <em>Now</em>}</p>
      <div>
        <h3>{item.title}</h3>
        <p className="metas">
          {item.teacher && <span className="meta"><UserRound aria-hidden="true" />{item.teacher}</span>}
          <Place data={data} session={session} />
        </p>
        <p className="tags">
          <span className="tag strong">{TYPE[item.type]}</span>
          {count && <span className="tag"><CalendarRange aria-hidden="true" />{count}</span>}
          <span className="tag strong"><UsersRound aria-hidden="true" />{whoAttends(data, item)}</span>
        </p>
        {item.note && <p className="caution"><TriangleAlert aria-hidden="true" />{item.note}</p>}
      </div>
      {state !== 'past' && <JoinZoom session={session} />}
    </article>
  )
}
