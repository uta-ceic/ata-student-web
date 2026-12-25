import { useEffect } from 'react'
import type { Settings } from '../../shared/profile'
import { time } from '../../timetable/schedule'
import type { Session } from '../../timetable/types'

/** Shows a browser notification when a reminder is due. Works while the app is open. */
export function useAlerts(next: Session[], settings: Settings, now: Date) {
  useEffect(() => {
    if (!settings.reminders || !('Notification' in window) || Notification.permission !== 'granted') return
    const timers = next.slice(0, 8).flatMap(({ item, start }) => {
      const lead = item.mode === 'online' ? settings.onlineLead : settings.campusLead
      const wait = +start - lead * 60_000 - Date.now()
      if (wait < 0 || wait > 15_000) return []
      const body = item.mode === 'online' ? `Starts at ${time(start)}. Get ready to join Zoom.` : `Starts at ${time(start)} in ${item.room}. Time to head to campus.`
      return [setTimeout(() => {
        try { new Notification(item.title, { body, tag: `${item.id}-${+start}` }) } catch { /* some phones only allow this in installed apps */ }
      }, wait)]
    })
    return () => timers.forEach(clearTimeout)
  }, [next, settings, now])
}
