import { Bell, CalendarDays, House, TrainFront } from 'lucide-react'
import { Bear } from '../shared/components/Bear'
import type { View } from './navigation'

const TABS: { id: View; label: string; Icon: typeof House }[] = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'schedule', label: 'Schedule', Icon: CalendarDays },
  { id: 'transport', label: 'Transport', Icon: TrainFront },
  { id: 'reminders', label: 'Reminders', Icon: Bell },
]

/** A tab bar on phones, a sidebar on wide screens */
export function TabBar({ view }: { view: View }) {
  return (
    <nav className="tabs" aria-label="Main">
      <div className="brand"><Bear /><strong>ATA Student</strong></div>
      {TABS.map(({ id, label, Icon }) => (
        <a key={id} href={`#${id}`} aria-current={view === id ? 'page' : undefined}><Icon aria-hidden="true" /><span>{label}</span></a>
      ))}
    </nav>
  )
}
