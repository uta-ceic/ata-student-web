import { useState } from 'react'
import type { Timetable } from '../../timetable/types'
import { isoDate } from '../../timetable/schedule'
import type { Profile } from '../profile'
import { GroupForm } from './GroupForm'
import { NumberForm } from './NumberForm'

const EMPTY: Profile = { firstName: '', lastName: '', studentId: '', groups: [], meetings: {} }

/** Two ways to find your classes: the student number, or choosing the groups */
export function ProfileForm({ data, start, label, onDone }: { data: Timetable; start: Profile | null; label: string; onDone: (p: Profile) => void }) {
  const old = start ?? EMPTY
  const [byHand, setByHand] = useState(!!start && !start.studentId)
  return (
    <>
      {byHand
        ? <GroupForm data={data} start={old.groups} label={label} onDone={(groups) => onDone({ ...old, studentId: '', groups, meetings: {} })} />
        : <NumberForm start={old.studentId} label={label} onDone={(studentId, found) => onDone({ ...old, studentId, ...found, checked: isoDate(new Date()) })} />}
      <button className="quiet" type="button" onClick={() => setByHand(!byHand)}>{byHand ? 'Use my student number' : 'Choose my groups by hand'}</button>
    </>
  )
}
