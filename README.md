# cadence

A **sales CRM**: accounts and contacts, a **deal pipeline** with a kanban board,
**weighted forecasting**, **lead scoring**, quotas, quotes and outreach **sequences**.
Node service on a narrow in-memory `Store` (tests run with no DB).

## Highlights
- **Weighted forecast** &mdash; &Sigma; amount &times; stage probability; commit / best-case buckets
- **Lead scoring** &mdash; firmographic fit + engagement &rarr; A/B/C/D grade
- **Pipeline** &mdash; stage advancement, win/loss, per-stage counts & value
- **Quota attainment**, **quote totals**, **sequence stepping**

## Run
```
npm install
node scripts/seed.js
npm test
```

## Screenshots

| Pipeline (kanban) | Account 360 |
|-------------------|-------------|
| ![pipeline](docs/screenshots/pipeline.png) | ![account](docs/screenshots/account.png) |

| Forecast | Leads inbox |
|----------|-------------|
| ![forecast](docs/screenshots/forecast.png) | ![leads](docs/screenshots/leads.png) |

| Sequences |
|-----------|
| ![sequences](docs/screenshots/sequences.png) |
