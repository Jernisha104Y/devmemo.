# DevMemo — Your Personal Debugging Memory

DevMemo is a private, browser-only journal for documenting debugging work. Keep the original problem, the experiments that did and did not help, the final solution, and what you learned together in one searchable place.

> “Don't just fix bugs. Learn from them. Remember how you fixed them.”

## Problem statement

Developers often solve the same class of problem more than once because the context and troubleshooting path disappear after the immediate fix. DevMemo makes that journey easy to capture and retrieve. It is a manual documentation tool: it does not inspect code, detect errors, or provide AI debugging.

## Features

- Dashboard totals for all, resolved, open, investigating, and recurring bugs, calculated from saved records.
- A structured create/edit form for project, technologies, category, severity, date, problem description, error, reproduction steps, attempts, solution, references, and learning notes.
- Save unresolved bugs without filling in a solution or learning notes.
- Search history across title, project, error, and problem details; filter by technology, category, status, and severity; sort by encounter date.
- Full record view with an attempts timeline, status changes, recurring toggle, copy actions, and confirmed deletion.
- Learning insights based on actual records, including breakdowns by technology, category, and severity.
- JSON export, validated import with merge/replace choice, and a clear-records action.
- Five realistic starter memories on first launch; clearing the records is permanent until a backup is restored or new records are entered.
- Responsive dark interface with a compact mobile navigation drawer.
- Keyboard shortcuts: `Ctrl/Cmd + N` to record a bug and `Ctrl/Cmd + K` to open history.

## Technology stack

- React 18 and JavaScript
- Vite
- React Router
- Lucide React
- CSS
- Browser LocalStorage

No backend, account, or external API is used. Google Fonts are referenced for typography; system font fallbacks are included.

## Project structure

```text
src/
  components/      Shared UI and the create/edit bug form
  layout/          Sidebar, top bar, responsive shell
  pages/           Dashboard, history, details, insights, settings
  styles/          Application styles
  utils/           Constants, formatting helpers, LocalStorage and backup logic
  App.jsx          Routes and application state
  main.jsx         React entry point
index.html
```

## Installation

Install Node.js (LTS recommended), then in this folder run:

```bash
npm install
npm run dev
```

Vite prints the local development URL, typically `http://localhost:5173/`. To create and serve a production build:

```bash
npm run build
npm run preview
```

## LocalStorage and backups

Records are stored under the `devmemo.records.v1` LocalStorage key in the current browser profile. The first visit seeds five example records. Subsequent visits read the saved value instead of reseeding it. Clearing records writes an empty array, so examples do not return on refresh. Clearing site data or changing browsers/devices removes access to that local copy; export JSON periodically to keep a portable backup.

The backup file contains an app name, schema version, export timestamp, and records. Import checks that every record has the required basic structure before presenting a confirmation. You can merge a backup into current records or replace current records. Merge assigns fresh IDs to the imported entries to keep them independent.

## Screenshots

The screenshots below show the dashboard, bug-entry form, and debugging history. Place the corresponding image files in `docs/screenshots/` using these names so they render on GitHub:

### Dashboard

![DevMemo dashboard](docs/screenshots/dashboard.png)

### Record a bug

![DevMemo bug entry form](docs/screenshots/record-a-bug.png)

### Debugging history

![DevMemo debugging history](docs/screenshots/debugging-history.png)

## Future enhancements

- Optional tags and saved filter presets.
- Markdown rendering for solution notes.
- A migration path for future backup schema versions.
- User-controlled theme and date display preferences.
- Automated unit and browser interaction coverage.
