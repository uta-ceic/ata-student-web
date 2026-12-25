# ATA Student web

The browser version of [ATA Student](https://apps.apple.com/cz/app/ata-student/id6821236485): your timetable, commute and class reminders at ATA Warsaw.

## Run it

You need Node.js 22 or later.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run build` | Checks types and builds to `dist` |
| `npm run sync-data` | Copies the latest [ata-timetable](https://github.com/uta-ceic/ata-timetable) |
| `npm run deploy` | Syncs, tests, builds and deploys to Cloudflare |

## Where things are

```
src/
  app/         start-up, navigation, tab bar
  features/    one folder per screen, with its logic, styles and tests
  shared/      components, styles and storage used by several features
  timetable/   which classes happen when, with no interface code
```

A feature may use `shared` and `timetable`. It does not reach into another feature: what two features need moves to `shared`.

## Privacy

Names, student IDs and addresses stay in the visitor's browser. Students choose their group themselves: looking it up by student ID on a public site would let anyone see who studies what.
