import { expect, test } from 'vitest'
import { data, jane } from './fixtures'
import { countdown, leaveAt, myClasses, sessionsOn, time, upcoming } from './schedule'

const mine = myClasses(data, jane)

test('only my groups', () => {
  expect(mine.every((c) => c.group !== 'B' && c.semester === 'V')).toBe(true)
  expect(mine.some((c) => c.id === 'net-lab-a')).toBe(false)
})
test('half-term classes swap over', () => {
  expect(sessionsOn(data, mine, new Date(2026, 9, 5))[0].item.id).toBe('auto-lec')
  expect(sessionsOn(data, mine, new Date(2026, 10, 30))[0].item.id).toBe('emb-lec')
})
test('nothing during a break; next class is after it', () => {
  expect(sessionsOn(data, mine, new Date(2026, 11, 28))).toEqual([])
  expect(upcoming(data, mine, new Date(2026, 11, 25))[0].start).toEqual(new Date(2027, 0, 7, 9, 50))
})
test('a running class still counts, a finished one does not', () => {
  expect(upcoming(data, mine, new Date(2026, 9, 5, 11, 0))[0].item.id).toBe('auto-lec')
  expect(upcoming(data, mine, new Date(2026, 9, 5, 11, 30))[0].item.id).toBe('se-lec')
})
test('nothing after the term', () => expect(upcoming(data, mine, new Date(2027, 1, 1))).toEqual([]))
test('countdown and leave time', () => {
  expect(countdown(51 * 3_600_000)).toBe('2d 3h')
  expect(countdown(59 * 60_000)).toBe('59 min')
  expect(time(leaveAt(new Date(2026, 9, 6, 9, 50), 35))).toBe('09:05')
})
