import type { Membership } from '../timetable/types'

const PROBLEMS: Record<number, string> = {
  400: 'A student number has only digits.',
  404: 'This number is not in the group lists. Check it, or choose your groups by hand.',
  429: 'Too many tries. Wait a minute, then try again.',
}

/** Asks the server for one student's groups and Zoom links. Throws an Error with a text to show. */
export async function findStudent(number: string): Promise<Membership> {
  const response = await fetch('./api/student', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ number }),
  }).catch(() => { throw new Error('No connection. Check your internet and try again.') })
  const json = response.headers.get('Content-Type')?.includes('json')
  if (!response.ok || !json) throw new Error((json && PROBLEMS[response.status]) || 'Student numbers do not work right now. Choose your groups by hand.')
  return response.json()
}
