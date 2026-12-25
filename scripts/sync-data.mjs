// Copies the latest timetable from the ata-timetable repository into public/data
import { writeFileSync } from 'node:fs'

const source = 'https://raw.githubusercontent.com/uta-ceic/ata-timetable/main/timetable.json'
const response = await fetch(source)
if (!response.ok) {
  console.error(`Could not read ${source} (${response.status}). Is ata-timetable public and pushed?`)
  process.exit(1)
}
const text = await response.text()
const { classes, updated } = JSON.parse(text)
writeFileSync(new URL('../public/data/timetable.json', import.meta.url), text)
console.log(`${classes.length} classes, updated ${updated}.`)
