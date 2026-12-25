import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import type { Timetable } from './types'

// Runs on the timetable that is about to go live, so a broken one never does
test('the bundled timetable fits this app', () => {
  const text = readFileSync('public/data/timetable.json', 'utf8')
  const data: Timetable = JSON.parse(text)
  expect(data.classes.length).toBeGreaterThan(50)
  for (const c of data.classes) {
    expect(c.dates.length || c.note, c.id).toBeTruthy()
    expect(c.groups.every((g) => data.semesters.some((s) => g === s.id || g.startsWith(`${s.id} `))), c.id).toBe(true)
  }
  expect(text).not.toMatch(/zoom\.us/)
})
