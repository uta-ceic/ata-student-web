import { useState } from 'react'
import type { ScreenProps } from '../../app/screen'
import { myClasses } from '../../timetable/schedule'
import type { Profile } from '../../shared/profile'
import { Head } from '../../shared/components/Head'
import { TYPE } from '../../timetable/labels'
import { ProfileForm } from '../../shared/components/ProfileForm'
import { StudentCard } from './StudentCard'

export function ProfileScreen({ data, profile, settings, update, setProfile, reset }: ScreenProps & { setProfile: (p: Profile) => void; reset: () => void }) {
  const [edit, setEdit] = useState(false)
  const [sure, setSure] = useState(false)
  const programme = data.programmes.find((p) => p.id === profile.programme)!
  const semester = programme.semesters.find((s) => s.id === profile.semester)!
  const subjects = Map.groupBy(myClasses(data, profile), (c) => c.title)

  if (edit) return (
    <><Head over="Profile" title="Change your details" action={<button className="pill" onClick={() => setEdit(false)}>Cancel</button>} />
      <div className="narrow"><ProfileForm data={data} start={profile} label="Save changes" onDone={(p) => { setProfile(p); setEdit(false) }} /></div></>
  )
  return (
    <>
      <Head over="Profile" title={`${profile.firstName} ${profile.lastName}`} action={<button className="pill" onClick={() => setEdit(true)}>Edit</button>}>{programme.field}, {semester.year}</Head>
      <div className="columns">
        <div className="stack">
          <StudentCard profile={profile} programme={programme.name} />
          <p className="note">For your own reference. This is not an official student ID.</p>
          <section className="card"><h2>Appearance</h2>
            <div className="segments" role="group" aria-label="Appearance">{(['system', 'light', 'dark'] as const).map((t) => <button key={t} aria-pressed={settings.theme === t} onClick={() => update({ theme: t })}>{t[0].toUpperCase() + t.slice(1)}</button>)}</div>
          </section>
          <section className="card"><h2>Your data</h2><p>Your details live only in this browser. Erasing them cannot be undone.</p>
            {sure ? <p className="buttons"><button className="danger" onClick={reset}>Erase everything</button><button className="quiet" onClick={() => setSure(false)}>Keep it</button></p> : <button className="quiet" onClick={() => setSure(true)}>Erase my data</button>}
          </section>
        </div>
        <section className="card list"><h2>Subjects this term</h2>
          {[...subjects].map(([title, items]) => <div className="item" key={title}><p><strong>{title}</strong><span>{[...new Set(items.map((c) => TYPE[c.type]))].join(', ')}</span></p><span>{[...new Set(items.map((c) => c.teacher).filter(Boolean))].join(', ')}</span></div>)}
        </section>
      </div>
    </>
  )
}
