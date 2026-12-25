import { useState } from 'react'
import type { Timetable } from '../../timetable/types'

const NONE = 'none'

/** For students who are not in the group lists, or would rather not type their number */
export function GroupForm({ data, start, label, onDone }: { data: Timetable; start: string[]; label: string; onDone: (groups: string[]) => void }) {
  const [id, setId] = useState(data.semesters.find((s) => start.includes(s.id))?.id ?? '')
  const semester = data.semesters.find((s) => s.id === id)
  const [picked, setPicked] = useState<Record<string, string>>(() =>
    Object.fromEntries((semester?.choices ?? []).map((c) => [c.label, c.options.find((o) => start.includes(o.group))?.group ?? NONE])))
  // Project group D of Application Programming only fits students of that major
  const choices = semester?.choices.filter((c) => c.label !== 'Project group' || c.options.some((o) => o.group.startsWith(`${picked.Major} `))) ?? []
  const ready = semester && choices.every((c) => picked[c.label])
  const fields = Map.groupBy(data.semesters, (s) => s.field)

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (ready) onDone([semester.id, ...choices.map((c) => picked[c.label]).filter((g) => g !== NONE)]) }}>
      <div className="card fields">
        <label className="wide">Semester
          <select value={id} onChange={(e) => { setId(e.target.value); setPicked({}) }} required>
            <option value="" disabled>Choose your semester</option>
            {[...fields].map(([field, list]) => <optgroup key={field} label={field}>{list.map((s) => <option key={s.id} value={s.id}>Semester {s.id.split(' ')[1]} ({s.id})</option>)}</optgroup>)}
          </select></label>
        {choices.map((c) => (
          <label key={c.label}>{c.label}
            <select value={picked[c.label] ?? ''} onChange={(e) => setPicked({ ...picked, [c.label]: e.target.value })} required>
              <option value="" disabled>Choose</option>
              {c.options.map((o) => <option key={o.group} value={o.group}>{o.label}</option>)}
              <option value={NONE}>{c.label === 'Major' ? 'Another one' : 'None of these'}</option>
            </select></label>
        ))}
      </div>
      <button className="primary" disabled={!ready}>{label}</button>
    </form>
  )
}
