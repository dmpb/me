---
title: Marcadorcito
description: HR attendance system with location-based clock-in per site, justifications, leave and vacation requests approved by managers, shifts and reports.
area: Human resources
slug: marcadorcito
order: 3
featured: true
role: Full stack design and development, solo
year: "2026"
outcome: Complete system with role-based portals, tests and green CI on every change.
stack:
  - Laravel
  - React
  - Inertia
  - TypeScript
  - PostgreSQL
  - Tailwind CSS
---

## The problem

Tracking attendance for a team spread across several sites, with part of it working remotely,
usually ends up in spreadsheets: clock-ins nobody can verify, late arrivals justified over chat and
vacation balances nobody knows how to calculate.

## What I built

A Laravel monolith with Inertia and React, with three portals by role:

- **Employee** (`/app`): clocks in and out from the phone with their location, justifies late
  arrivals or missed punches and requests leave or vacation.
- **Manager** (`/jefe`): approves requests, follows the team's attendance and exports reports.
- **Admin** (`/admin`): sites and their radius, shifts, holidays, departments, company policies,
  punch adjustments and connectors that send notifications to other apps.

It includes 2FA and passkeys with Fortify, a Spanish and English interface, and on-site, hybrid
and remote work modes.

## Technical decisions

- **A geofence per site.** Each site has coordinates and a radius; distance is calculated with the
  Haversine formula, and a reading with poor GPS accuracy does not count as inside the site (the
  limit is configurable). The company chooses whether a punch outside the site is rejected or
  accepted and flagged for review.
- **The server sets the time.** The device time is stored only for reference, so nobody can move
  their phone's clock forward to arrive "on time".
- **Heavy work in the background.** CSV reports are generated in a queue, and the scheduler closes
  each day (absences and incomplete punches), carries vacation balances over every January 1st and
  cleans up old exports, all in the company's time zone.
- **Audited changes.** Every admin adjustment stores the old and new values, who made it and from
  which IP.
- **Quality on every commit.** Pint, PHPStan, PHPUnit and the frontend type check run in CI.

## What I would do differently

I would design an offline mode for clocking in from the start: at sites with poor signal, the
punch should be stored on the phone and sent once the connection is back.
