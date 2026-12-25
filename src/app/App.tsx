import { useEffect, useMemo, useState } from 'react'
import { Home } from '../features/home/Home'
import { Momo } from '../features/momo/Momo'
import { ProfileScreen } from '../features/profile/Profile'
import { Reminders } from '../features/reminders/Reminders'
import { useAlerts } from '../features/reminders/useAlerts'
import { Schedule } from '../features/schedule/Schedule'
import { Transport } from '../features/transport/Transport'
import { Welcome } from '../features/welcome/Welcome'
import { Bear } from '../shared/components/Bear'
import { useNow } from '../shared/useNow'
import { findStudent } from '../shared/student'
import { useStore } from '../shared/useStore'
import { isoDate, myClasses, upcoming } from '../timetable/schedule'
import type { Timetable } from '../timetable/types'
import { useView } from './navigation'
import type { ScreenProps } from './screen'
import { TabBar } from './TabBar'

export function App() {
  const [data, setData] = useState<Timetable | null>(null)
  const [failed, setFailed] = useState(false)
  const [momo, setMomo] = useState(false)
  const [view, go] = useView()
  const { profile, settings, setProfile, update, reset } = useStore()
  const now = useNow()

  const load = () => {
    setFailed(false)
    fetch('./data/timetable.json')
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then(setData, () => setFailed(true))
  }
  useEffect(load, [])
  useEffect(() => {
    // Groups and Zoom links can change during the term, so look once a day. Offline, the saved ones stay
    const today = isoDate(new Date())
    if (profile?.studentId && profile.checked !== today) findStudent(profile.studentId).then((found) => setProfile({ ...profile, ...found, checked: today }), () => {})
  }, [])
  useEffect(() => {
    if (settings.theme === 'system') delete document.documentElement.dataset.appTheme
    else document.documentElement.dataset.appTheme = settings.theme
  }, [settings.theme])

  // A semester can disappear when a new term's timetable goes live
  const valid = data && profile && data.semesters.some((s) => profile.groups.includes(s.id))
  const next = useMemo(() => (data && valid && profile ? upcoming(myClasses(data, profile), now, 60) : []), [data, profile, valid, now])
  useAlerts(next, settings, now)

  if (failed) return <main className="center"><h1>The timetable did not load</h1><p>Check your connection, then try again.</p><button className="primary" onClick={load}>Try again</button></main>
  if (!data) return <main className="center" aria-busy="true"><Bear /><p>Loading timetable…</p></main>
  if (!profile || !valid) return <Welcome data={data} saved={profile} onDone={(p) => { setProfile(p); go('home') }} />

  const props: ScreenProps = { data, profile, settings, update, now, next, go, openMomo: () => setMomo(true) }
  return (
    <div className="shell">
      <TabBar view={view} onAsk={() => setMomo(true)} />
      <main className={`screen ${view}`}>
        {view === 'home' && <Home {...props} />}
        {view === 'schedule' && <Schedule {...props} />}
        {view === 'transport' && <Transport {...props} />}
        {view === 'reminders' && <Reminders {...props} />}
        {view === 'profile' && <ProfileScreen {...props} setProfile={setProfile} reset={reset} />}
      </main>
      <Momo {...props} open={momo} close={() => setMomo(false)} />
    </div>
  )
}
