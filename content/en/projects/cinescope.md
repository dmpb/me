---
title: CineScope
description: Netflix-inspired movie catalog powered by the TMDb API, with server rendering and ISR to load fast without serving stale data.
image: cinescope.png
area: Catalog
slug: cinescope
order: 3
featured: true
role: Frontend development, solo
year: "2026"
outcome: A home page that still renders when one of its data sources fails.
stack:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - Playwright
demo: https://cine-scope-hazel.vercel.app
repo: https://github.com/dmpb/CineScope
---

## The problem

A movie catalog has to show dozens of lists (trending, popular, by genre), and each one is a call
to an external API. If everything is fetched from the browser, the home page is slow to appear; if
it is only generated at build time, the data goes stale.

## What I built

A Next.js (App Router) application to explore movies: a home page with a featured movie and its
trailer, rows by category and genre, live search and a detail view for each movie. It is fully
responsive and designed to be browsed quickly, like a streaming service.

## Technical decisions

- **Server Components and ISR.** Lists are fetched on the server and regenerated periodically: users
  get ready-made HTML and the data refreshes without redeploying.
- **A dedicated layer over TMDb.** Components do not know the API: they ask a module that
  centralizes calls, authentication and data shape. Switching providers touches a single place.
- **Partial rendering on failure.** Each home block is fetched separately; if one fails, the page
  still renders without it and the server logs which block failed and how long each one took.

## Quality

Linting, type checks and tests before every change, plus Playwright smoke tests for the main flows:
from the home page to a detail view, and search via a URL parameter. The development environment
runs in Docker so it is the same on any machine.

## What I would do differently

I would add a cache shared across blocks from the start: several rows request overlapping data.
