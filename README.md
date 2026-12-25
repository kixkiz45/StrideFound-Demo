# StrideFound · Campus lost and found

**[Open the interactive demo](https://kixkiz45.github.io/stridefound-demo/)** · [Original team project](https://github.com/kixkiz45/Stridefound) · [Matching rules](https://github.com/kixkiz45/Stridefound/blob/main/docs/matching/README.md)

Our team built StrideFound to help people reunite lost belongings with their owners.

## Sign in

Enter a username or email below and use the shared demo password **CampusDemo7!**. These fictional accounts work only in this preview. Never enter a personal password or real contact information.

| Username | Email | Try this |
| --- | --- | --- |
| student | student@example.test | Open My Reports and choose Matches on the black wallet. |
| faculty | faculty@example.test | Browse reports, post a found item or edit an existing report. |
| admin | admin@example.test | Open Admin, filter by status and remove a report with a reason. |

![Demo sign-in page and sample accounts](screenshots/login.jpg)

## Walk through the app

| Home | Browse |
| --- | --- |
| ![Home with actions to report and search](screenshots/home.jpg) | ![Search across campus reports](screenshots/browse.jpg) |
| **Possible matches** | **Admin review** |
| ![Ranked wallet matches with scores](screenshots/matches.jpg) | ![Moderator reviewing a report](screenshots/admin.jpg) |

The student's black wallet scores **86/100** against a found wallet. The category contributes 30 points, description 14, color 15, date 12 and location 15. Edit the lost date to September 11, 2026, then check the score again. It should rise to 89. Scores measure similarity and cannot prove ownership.

To try a new account, use a fictional name, an unused address ending in `@example.test` and the shared demo password. Changes persist across logins in the same tab. **Reset demo** restores the original examples and signs you out.

## How this version works

The demo uses the original React screens, hash routing and a [JavaScript simulation](app/src/api/client.js) of the server. Login checks, roles, reports and matching run in the browser. The demonstration uses session storage and provides no secure access control or shared database. Real university accounts and live submissions are unsupported.

The [original project](https://github.com/kixkiz45/Stridefound) uses a Spring Boot backend. The demo adds a working Mark resolved action and displays pickup information on found reports.

## Develop locally

With Node.js and npm installed, run these commands from the repository root.

```sh
cd app
npm ci
npm run dev
```

Use the local URL printed by Vite. To rebuild the static site, run `npm run build -- --base ./` in `app/` and copy the contents of `dist/` to the repository root. GitHub Pages serves the root.

To run the browser checks with Chrome installed, run `npm install --no-save playwright` in `app/`, then `node check.cjs http://localhost:5173/` using the running Vite URL.

## Contributors

**Pace University Software Engineering Studio team** · Josephine Chan, Kissinger Kissi, Mostafa Omar, and Justin Tom

Kissinger Kissi developed the matching feature and adapted the team's React interface for this browser demo.
