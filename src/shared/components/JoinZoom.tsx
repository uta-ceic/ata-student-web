import { Video } from 'lucide-react'
import type { Session } from '../../timetable/types'

export function JoinZoom({ session }: { session: Session }) {
  const { mode, zoom, note } = session.item
  if (mode !== 'online') return null
  if (zoom) return <a className="primary" href={zoom.url} target="_blank" rel="noreferrer"><Video aria-hidden="true" />Join Zoom</a>
  // A note already explains why there is no link
  return note ? null : <a className="primary" href="#profile"><Video aria-hidden="true" />Get the Zoom link with your student number</a>
}
