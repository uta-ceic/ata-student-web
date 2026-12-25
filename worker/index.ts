import { findStudent, type Private } from './student'

interface Env {
  PRIVATE: { get(key: string, options: { type: 'json'; cacheTtl: number }): Promise<Private | null> }
  LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> }
}

const answer = (status: number, body: object) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } })

/** Serves /api. Everything else is a static file and never gets here. */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== '/api/student') return answer(404, { error: 'not-found' })
    // The number travels in the body, so it does not end up in addresses, history or logs
    if (request.method !== 'POST') return answer(405, { error: 'method' })
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return answer(415, { error: 'type' })

    const { success } = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' })
    if (!success) return answer(429, { error: 'too-many' })

    const body = (await request.json().catch(() => null)) as { number?: unknown } | null
    const number = body?.number
    if (typeof number !== 'string' || !/^\d{4,8}$/.test(number)) return answer(400, { error: 'number' })

    const data = await env.PRIVATE.get('private', { type: 'json', cacheTtl: 300 })
    if (!data) return answer(503, { error: 'not-ready' })
    const student = findStudent(data, number)
    return student ? answer(200, student) : answer(404, { error: 'unknown' })
  },
}
