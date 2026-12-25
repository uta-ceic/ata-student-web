import { expect, test } from 'vitest'
import { data, jane } from './fixtures'
import { countOf, groupName, myGroups, studies } from './labels'
import { countdown, leaveAt, myClasses, sessionsOn, time, upcoming } from './schedule'

const mine = myClasses(data, jane)

test('only my groups, with my Zoom links', () => {
  expect(mine.map((c) => c.id)).toEqual(['lecture', 'lab-a'])
  expect(mine[0].zoom?.code).toBe('42')
  expect(data.classes[0].zoom).toBeUndefined()
})
test('classes happen on their dates only', () => {
  expect(sessionsOn(mine, new Date(2026, 9, 5)).map((s) => s.item.id)).toEqual(['lecture'])
  expect(sessionsOn(mine, new Date(2026, 9, 19))).toEqual([])
})
test('the next class is after the break', () => {
  expect(upcoming(mine, new Date(2026, 11, 25))[0].start).toEqual(new Date(2027, 0, 11, 9, 50))
})
test('a running class still counts, a finished one does not', () => {
  expect(upcoming(mine, new Date(2026, 9, 5, 11, 0))[0].item.id).toBe('lecture')
  expect(upcoming(mine, new Date(2026, 9, 5, 11, 30))[0].item.id).toBe('lab-a')
})
test('nothing after the term', () => expect(upcoming(mine, new Date(2027, 1, 1))).toEqual([]))
test('countdown and leave time', () => {
  expect(countdown(51 * 3_600_000)).toBe('2d 3h')
  expect(countdown(59 * 60_000)).toBe('59 min')
  expect(time(leaveAt(new Date(2026, 9, 6, 9, 50), 35))).toBe('09:05')
})
test('names', () => {
  expect(studies(data, jane.groups)).toBe('Computer Engineering, semester\u00a0V')
  expect(groupName(data, 'AI V')).toBe('Everyone')
  expect(myGroups(data, jane.groups)).toEqual(['Group A', 'Application Programming'])
  expect(countOf(sessionsOn(mine, new Date(2026, 9, 12))[0])).toBe('2 of 3')
})
