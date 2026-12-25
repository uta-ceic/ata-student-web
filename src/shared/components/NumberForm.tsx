import { useState } from 'react'
import type { Membership } from '../../timetable/types'
import { findStudent } from '../student'

/** Sign in without an account: the student number finds the groups */
export function NumberForm({ start, label, onDone }: { start: string; label: string; onDone: (studentId: string, found: Membership) => void }) {
  const [number, setNumber] = useState(start)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')

  const submit = async () => {
    setBusy(true)
    setProblem('')
    try {
      onDone(number, await findStudent(number))
    } catch (error) {
      setProblem((error as Error).message)
      setBusy(false)
    }
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); submit() }}>
      <div className="card fields">
        <label className="wide">Student number
          <input value={number} onChange={(e) => { setNumber(e.target.value.replace(/\D/g, '').slice(0, 8)); setProblem('') }}
            inputMode="numeric" autoComplete="off" placeholder="5 digits" aria-describedby="number-problem" aria-invalid={!!problem} /></label>
        <p className="wide error" id="number-problem" role="alert">{problem}</p>
      </div>
      <button className="primary" disabled={busy || number.length < 4}>{busy ? 'Looking for your groups…' : label}</button>
    </form>
  )
}
