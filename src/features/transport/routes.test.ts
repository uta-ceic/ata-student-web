import { expect, test } from 'vitest'
import { routes } from './routes'

test('addresses are safe in a link', () => {
  const [google, apple] = routes('ul. Rejtana 16, 02-516 Warszawa', 'Świętokrzyska 1 & 2')
  expect(new URL(google.href).searchParams.get('origin')).toBe('Świętokrzyska 1 & 2')
  expect(new URL(apple.href).searchParams.get('daddr')).toBe('ul. Rejtana 16, 02-516 Warszawa')
})
test('no home address, no start point', () => {
  expect(routes('ul. Rejtana 16', ' ').every((r) => !/origin|saddr|fn=/.test(r.href))).toBe(true)
})
