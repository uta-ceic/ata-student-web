import { Bear } from '../../shared/components/Bear'
import { ProfileForm } from '../../shared/components/ProfileForm'
import type { Profile } from '../../shared/profile'
import type { Timetable } from '../../timetable/types'

export function Welcome({ data, saved, onDone }: { data: Timetable; saved: Profile | null; onDone: (p: Profile) => void }) {
  return (
    <main className="welcome">
      <section className="cover">
        <Bear />
        <h1>Welcome to ATA Student</h1>
        <p>Type your student number once. After that you only see the classes that are yours.</p>
      </section>
      <section className="setup">
        {saved && <p className="sample">Your semester is not in the new timetable. Look it up again to continue.</p>}
        <ProfileForm data={data} start={saved} label="Show my timetable" onDone={onDone} />
        <p className="note">Computer Engineering, and Mechanical Engineering I. No account and no password: your number finds your groups in the university’s lists and is remembered only in this browser.</p>
      </section>
    </main>
  )
}
