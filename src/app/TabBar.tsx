import { Bell, CalendarDays, House, MessageCircle, TrainFront, UserRound } from 'lucide-react'
import { Bear } from '../shared/components/Bear'
import type { View } from './navigation'

const TABS: { id: View; label: string; Icon: typeof House }[] = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'schedule', label: 'Schedule', Icon: CalendarDays },
  { id: 'transport', label: 'Transport', Icon: TrainFront },
  { id: 'reminders', label: 'Reminders', Icon: Bell },
  { id: 'profile', label: 'Profile', Icon: UserRound },
]

/** A tab bar on phones, a sidebar on wide screens */
export function TabBar({ view, onAsk }: { view: View; onAsk: () => void }) {
  return (
    <nav className="tabs" aria-label="Main">
      <div className="brand"><Bear /><strong>ATA Student</strong></div>
      {TABS.map(({ id, label, Icon }) => (
        <a key={id} href={`#${id}`} aria-current={view === id ? 'page' : undefined}><Icon aria-hidden="true" /><span>{label}</span></a>
      ))}
      <button className="ask" onClick={onAsk}><MessageCircle aria-hidden="true" /><span>Ask Momo</span></button>
    </nav>
  )
}
