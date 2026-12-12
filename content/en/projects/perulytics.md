---
title: Perulytics
description: Platform that tracked the count of Peru's 2026 presidential election in real time, focused on the race for second place and a spot in the runoff.
image: perulytics.png
area: Real-time data
slug: perulytics
order: 1
featured: true
role: Full stack design and development, solo
year: "2026"
outcome: Backend and dashboard in production during the first-round count.
stack:
  - NestJS
  - PostgreSQL
  - Prisma
  - Next.js
  - TypeScript
  - Recharts
repo: https://github.com/dmpb/Perulytics
---

## The problem

In the first round of 2026 the question was not who would win, but who would make the runoff:
second place came down to a few votes and changed with every update from ONPE, Peru's electoral
office. The official site shows the current state, but not how the gap between two candidates
evolves or where it is heading.

## What I built

A platform in two parts:

- **NestJS backend** ([code](https://github.com/dmpb/Perulytics)): reads ONPE's results every two
  minutes, stores each reading as a historical *snapshot* in PostgreSQL and exposes a REST API
  designed for dashboards: ranking, vote evolution and candidate comparisons.
- **Next.js dashboard** ([code](https://github.com/dmpb/Perulytics-web)): puts the race for second
  place front and center (gap in percentage and votes, and each candidate's *momentum*) and always
  shows the share of tallies processed and the ingestion status.

## Technical decisions

- **Store snapshots, not just the latest result.** ONPE only provides the current state; keeping
  every reading is what makes it possible to plot trends and compute momentum.
- **Polling from the dashboard.** The data changes every few minutes, not every second; querying the
  API on an interval is simpler and sturdier than keeping websockets open for this.
- **Fault-tolerant ingestion.** The source is not a documented public API and sometimes answers
  with an anti-bot page instead of data. Ingestion detects when the response is not JSON, logs the
  error and waits for the next reading, so the history stays clean; the dashboard always shows the
  ingestion status.

## Outcome

The system ran during the first-round count. After the election the deployment was taken down; the
code for both parts is still available on GitHub.

## What I would do differently

I would publish a static version with the full history from the start, so the project stayed
browsable after the election ended.
