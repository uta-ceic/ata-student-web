import { BadgeCheck } from 'lucide-react'
import { useState } from 'react'
import type { Profile } from '../profile'
import type { Timetable } from '../../timetable/types'

const EMPTY: Profile = { firstName: '', lastName: '', studentId: '', programme: '', semester: '', group: '' }

export function ProfileForm({ data, start, label, onDone }: { data: Timetable; start: Profile | null; label: string; onDone: (p: Profile) => void }) {
  const [p, setP] = useState<Profile>(start ?? EMPTY)
  const set = (change: Partial<Profile>) => setP((old) => ({ ...old, ...change }))
  const programme = data.programmes.find((x) => x.id === p.programme)
  const semester = programme?.semesters.find((s) => s.id === p.semester)
  const group = semester?.groups.includes(p.group) ? p.group : ''
  const ready = p.firstName.trim() && programme && semester && group

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (ready) onDone({ ...p, firstName: p.firstName.trim(), lastName: p.lastName.trim(), studentId: p.studentId.trim() }) }}>
      <div className="card fields">
        <label>First name<input value={p.firstName} onChange={(e) => set({ firstName: e.target.value })} autoComplete="given-name" required /></label>
        <label>Last name<input value={p.lastName} onChange={(e) => set({ lastName: e.target.value })} autoComplete="family-name" /></label>
        <label className="wide">Student ID <small>Optional. Only shown on your card.</small>
          <input value={p.studentId} onChange={(e) => set({ studentId: e.target.value.replace(/\D/g, '').slice(0, 8) })} inputMode="numeric" autoComplete="off" /></label>
      </div>
      <div className="card fields">
        <label className="wide">Programme
          <select value={programme?.id ?? ''} onChange={(e) => set({ programme: e.target.value })} required>
            <option value="" disabled>Choose a programme</option>
            {data.programmes.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select></label>
        <label>Semester
          <select value={semester?.id ?? ''} onChange={(e) => set({ semester: e.target.value })} disabled={!programme} required>
            <option value="" disabled>Choose</option>
            {programme?.semesters.map((s) => <option key={s.id} value={s.id}>{s.id} ({s.year})</option>)}
          </select></label>
        <label>Group
          <select value={group} onChange={(e) => set({ group: e.target.value })} disabled={!semester} required>
            <option value="" disabled>Choose</option>
            {semester?.groups.map((g) => <option key={g}>{g}</option>)}
          </select></label>
      </div>
      {ready && <p className="ok"><BadgeCheck aria-hidden="true" />{programme!.name}, semester {semester!.id}, group {group}</p>}
      <button className="primary" disabled={!ready}>{label}</button>
    </form>
  )
}
