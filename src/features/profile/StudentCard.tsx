import { Bear } from '../../shared/components/Bear'
import type { Profile } from '../../shared/profile'

export function StudentCard({ profile, programme }: { profile: Profile; programme: string }) {
  return (
    <section className="idcard" aria-label="Student card">
      <Bear />
      <p className="uni">University of Technology and Arts<br />in Applied Sciences in Warsaw</p>
      <p className="name">{profile.firstName}<br />{profile.lastName}</p>
      <dl><div><dt>Programme</dt><dd>{programme}</dd></div><div><dt>Semester</dt><dd>{profile.semester}</dd></div><div><dt>Group</dt><dd>{profile.group}</dd></div>{profile.studentId && <div><dt>Student ID</dt><dd>{profile.studentId}</dd></div>}</dl>
    </section>
  )
}
