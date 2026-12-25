import { MapPin, Video } from 'lucide-react'
import { campusOf } from '../../timetable/schedule'
import type { Session, Timetable } from '../../timetable/types'

export function Place({ data, session }: { data: Timetable; session: Session }) {
  const { item } = session
  return item.mode === 'online'
    ? <span className="meta"><Video aria-hidden="true" />Zoom</span>
    : <span className="meta"><MapPin aria-hidden="true" />{item.room}, {campusOf(data, item)?.name}</span>
}
