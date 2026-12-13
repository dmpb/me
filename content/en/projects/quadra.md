---
title: Quadra
description: Weekly schedule generator for businesses that run in shifts. An optimization engine builds the schedule around coverage, rest days and fairness, and explains which shift cannot be covered when there is no solution.
area: Shift scheduling
slug: quadra
order: 2
featured: true
role: Full stack design and development, solo
year: "2026"
outcome: Optimization engine and web app working, with the rules tested through cases shared by both services.
stack:
  - Laravel
  - React
  - TypeScript
  - Python
  - FastAPI
  - OR-Tools
  - PostgreSQL
  - Docker
---

## The problem

In a business open 24/7, like a gas station, the manager builds the weekly schedule by hand:
every post covered in the morning, afternoon and night shifts, one day off per person, time-off
requests, volunteers for double shifts and, on top of that, making sure the same people don't
always lose their weekends. When staff is just enough, a single approved request breaks the whole
schedule, and it is not obvious why.

## What I built

Two services running in Docker:

- **Web app in Laravel and React** for the manager: record requests and volunteers, press
  "Generate", adjust the result on a drag-and-drop grid (every change is checked against the
  rules) and publish the week as an image and text for WhatsApp. It includes "Cover an absence",
  which suggests who to call, a fairness dashboard and overtime reports in Excel. Staff get a
  mobile portal to see their schedule and request days off.
- **Python engine with OR-Tools (CP-SAT)**, exposed with FastAPI only inside the Docker network.
  Laravel queues the generation as a job and the worker calls the engine.

Posts are configured per business, so the same system works for any shift-based operation, not
just a gas station.

## Technical decisions

- **Hard rules and preferences kept apart.** Coverage, rest days and double shifts are
  non-negotiable constraints; fair weekends or alternating mornings and afternoons are preferences
  with configurable weights. The engine solves in two phases: first it minimizes only what is left
  uncovered, then it locks that minimum and optimizes the preferences. A preference can never break
  a hard rule.
- **Explain instead of failing.** When no schedule is possible, the engine returns which day and
  shift cannot be covered and why (for example, approved days off and no volunteer for a double
  shift), instead of a plain "no solution".
- **Reproducible results.** The solver uses a fixed seed and a deterministic time limit, not a
  wall-clock one: the same input always produces the same schedule.
- **One set of cases for two validators.** Rules are checked in Python (when generating) and in
  Laravel (when adjusting by hand). Both read the same JSON cases, one per rule, and must return
  exactly the same violations.

## What I would do differently

I would write the rule specification and its test cases before the first line of the engine. I
refined them along the way, and every change meant touching the engine, Laravel and the cases at
once.
