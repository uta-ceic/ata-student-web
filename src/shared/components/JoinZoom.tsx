import { Video } from 'lucide-react'
import type { Session } from '../../timetable/types'

export function JoinZoom({ session }: { session: Session }) {
  if (session.item.mode !== 'online') return null
  return (
    <a className="primary" href={session.item.zoom ?? 'https://zoom.us/join'} target="_blank" rel="noreferrer">
      <Video aria-hidden="true" />{session.item.zoom ? 'Join Zoom' : 'Open Zoom'}
    </a>
  )
}
