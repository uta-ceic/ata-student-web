import { expect, test } from 'vitest'
import { data, jane, settings } from '../../timetable/fixtures'
import { buildCalendar } from './calendar'

test('calendar file', () => {
  const ics = buildCalendar(data, jane, settings)
  expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(ics.match(/END:VALARM/g)?.length)
  expect(ics).toContain('DTSTART;TZID=Europe/Warsaw:20261005T095000')
  expect(ics).toContain('TRIGGER:-PT20M')
  expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(5)
  expect(ics).toContain('Passcode: 42')
  expect(ics.split('\r\n').every((l) => new TextEncoder().encode(l).length <= 75)).toBe(true)
})
