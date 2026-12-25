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
| `npm run preview` | Builds, then runs the site with its server code |
| `npm run sync-data` | Copies the latest [ata-timetable](https://github.com/uta-ceic/ata-timetable) |
| `npm run deploy` | Syncs, tests, builds and deploys to Cloudflare |

## Where things are

```
src/
  app/         start-up, navigation, tab bar
  features/    one folder per screen, with its logic, styles and tests
  shared/      components, styles and storage used by several features
  timetable/   which classes happen when, with no interface code
worker/        the server code: looks up one student number
```

A feature may use `shared` and `timetable`. It does not reach into another feature: what two features need moves to `shared`.

## Deployment

Every push to `main` goes live on its own. The workflow also looks for a new timetable every three hours. It needs the `CLOUDFLARE_API_TOKEN` secret of the organization.

## Private data

A student number finds the student's groups and Zoom links. Both lists stay out of this public repository, in a Cloudflare KV namespace. The importer in `ata-timetable` writes the file, and the owner of the Cloudflare account uploads it:

```sh
npx wrangler kv key put private --path private.json --namespace-id <id> --remote
```

Without it the site still works, and students choose their groups by hand. To try it on your computer, use `--binding PRIVATE --local` instead of the namespace.

What the server gives out:

- It answers for one number at a time, with that student's groups and links. It holds no names.
- One address gets 20 lookups a minute.
- There is no password. Anyone who knows a student's number can see that student's groups.

Names, addresses and settings stay in the visitor's browser.
