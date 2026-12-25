import { Bear } from '../../shared/components/Bear'
import type { Profile } from '../../shared/profile'
import { myGroups, studies } from '../../timetable/labels'
import type { Timetable } from '../../timetable/types'

export function StudentCard({ data, profile }: { data: Timetable; profile: Profile }) {
  const groups = myGroups(data, profile.groups)
  return (
    <section className="idcard" aria-label="Student card">
      <Bear />
      <p className="uni">University of Technology and Arts<br />in Applied Sciences in Warsaw</p>
      <p className="name">{profile.firstName || 'ATA'}<br />{profile.lastName || (profile.firstName ? '' : 'Student')}</p>
      <dl><div><dt>Studies</dt><dd>{studies(data, profile.groups)}</dd></div>{groups.length > 0 && <div><dt>Groups</dt><dd>{groups.join(', ')}</dd></div>}{profile.studentId && <div><dt>Student number</dt><dd>{profile.studentId}</dd></div>}</dl>
    </section>
  )
}
