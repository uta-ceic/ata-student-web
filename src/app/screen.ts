import type { Profile, Settings } from '../shared/profile'
import type { Session, Timetable } from '../timetable/types'
import type { View } from './navigation'

/** What every screen gets */
export interface ScreenProps {
  data: Timetable
  profile: Profile
  settings: Settings
  update: (change: Partial<Settings>) => void
  now: Date
  /** Classes still to come, soonest first */
  next: Session[]
  go: (v: View) => void
  openMomo: () => void
}
