import { useEffect, useState } from 'react'

export const VIEWS = ['home', 'schedule', 'transport', 'reminders', 'profile'] as const
export type View = (typeof VIEWS)[number]

export function useView(): [View, (v: View) => void] {
  const read = () => VIEWS.find((v) => v === location.hash.slice(1)) ?? 'home'
  const [view, setView] = useState<View>(read)
  useEffect(() => {
    const on = () => { setView(read()); scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return [view, (v) => { location.hash = v }]
}
