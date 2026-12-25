import { Bear } from '../../shared/components/Bear'
import type { Profile } from '../../shared/profile'
import type { Timetable } from '../../timetable/types'
import { ProfileForm } from '../../shared/components/ProfileForm'

export function Welcome({ data, saved, onDone }: { data: Timetable; saved: Profile | null; onDone: (p: Profile) => void }) {
  const demo = data.programmes[0]
  const semester = demo.semesters.at(-1)!
  return (
    <main className="welcome">
      <section className="cover">
        <Bear />
        <h1>Welcome to ATA Student</h1>
        <p>Pick your programme and group once. After that you only see the classes that are yours.</p>
      </section>
      <section className="setup">
        {saved && <p className="sample">Your group is not in the new timetable. Pick it again to continue.</p>}
        <ProfileForm data={data} start={saved} label="Continue" onDone={onDone} />
        {data.sample && <button className="quiet" onClick={() => onDone({ firstName: 'Jane', lastName: 'Fox', studentId: '12345', programme: demo.id, semester: semester.id, group: semester.groups[0] })}>Look around as a guest</button>}
        <p className="note">No account and no password. What you enter stays in this browser.</p>
      </section>
    </main>
  )
}
