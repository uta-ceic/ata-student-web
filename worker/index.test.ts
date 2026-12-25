import { expect, test } from 'vitest'
import worker from './index'

const store = {
  students: { '10001': ['AI V', 'AI V A'], '10002': ['AI I'] },
  meetings: {
    a: { groups: ['AI V'], url: 'https://zoom.us/j/1', code: '1' },
    b: { groups: ['AI I'], url: 'https://zoom.us/j/2', code: null },
  },
}
const env = (data: typeof store | null = store, success = true) => ({
  PRIVATE: { get: async () => data },
  LIMIT: { limit: async () => ({ success }) },
})
const post = (body: string, type = 'application/json') =>
  new Request('https://x.test/api/student', { method: 'POST', body, headers: { 'Content-Type': type } })
const status = async (request: Request, e = env()) => (await worker.fetch(request, e)).status

test('a student gets their own groups and links only', async () => {
  const response = await worker.fetch(post('{"number":"10001"}'), env())
  expect(response.headers.get('Cache-Control')).toBe('no-store')
  expect(await response.json()).toEqual({ groups: ['AI V', 'AI V A'], meetings: { a: { url: 'https://zoom.us/j/1', code: '1' } } })
})
test('everything else is refused', async () => {
  expect(await status(post('{"number":"99999"}'))).toBe(404)
  for (const bad of ['{"number":"__proto__"}', '{"number":10001}', '{}', 'null', 'no json']) expect(await status(post(bad))).toBe(400)
  expect(await status(post('{"number":"10001"}', 'text/plain'))).toBe(415)
  expect(await status(new Request('https://x.test/api/student'))).toBe(405)
  expect(await status(new Request('https://x.test/api/students'))).toBe(404)
  expect(await status(post('{"number":"10001"}'), env(store, false))).toBe(429)
  expect(await status(post('{"number":"10001"}'), env(null))).toBe(503)
})
