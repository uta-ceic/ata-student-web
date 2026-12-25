import { expect, test } from 'vitest'
import { data, jane, settings } from '../../timetable/fixtures'
import { ask } from './answer'

test('Momo', () => {
  const now = new Date(2026, 9, 5, 8, 50)
  expect(ask('What is my next class?', data, jane, settings, now)).toContain('starts in 1h 0m')
  expect(ask('When should I leave?', data, jane, settings, now)).toContain('Leave at 09:05')
  expect(ask('Who teaches Databases?', data, jane, settings, now)).toContain('M. Zielińska')
  expect(ask('tomorrow?', data, jane, settings, now)).toContain('R 14 A')
  expect(ask('pizza', data, jane, settings, now)).toContain('I only know')
})
