import { useEffect, useState } from 'react'
import type { Profile, Settings } from './profile'

/** Everything the app remembers stays in this browser. */
const KEY = 'ata-student'
export const DEFAULTS: Settings = { address: '', tripMinutes: 0, reminders: false, onlineLead: 20, campusLead: 60, theme: 'system' }

interface Saved { profile: Profile | null; settings: Settings }

function load(): Saved {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    // Profiles from before the real timetable have no groups and start again
    return { profile: Array.isArray(raw.profile?.groups) ? raw.profile : null, settings: { ...DEFAULTS, ...raw.settings } }
  } catch {
    return { profile: null, settings: DEFAULTS }
  }
}

export function useStore() {
  const [state, setState] = useState(load)
  useEffect(() => {
    try {
      if (state.profile || state.settings !== DEFAULTS) localStorage.setItem(KEY, JSON.stringify(state))
      else localStorage.removeItem(KEY)
    } catch { /* private mode: the app still works, it just forgets */ }
  }, [state])
  return {
    ...state,
    setProfile: (profile: Profile) => setState((s) => ({ ...s, profile })),
    update: (change: Partial<Settings>) => setState((s) => ({ ...s, settings: { ...s.settings, ...change } })),
    reset: () => setState({ profile: null, settings: DEFAULTS }),
  }
}
