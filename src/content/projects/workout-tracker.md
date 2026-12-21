---
title: Workout Tracker
summary: A training planner for a household that trains together. It reads Garmin data, scores readiness for upcoming events, and replans the week when life gets in the way.
order: 2
stack: [Go, Vue, Python, Postgres]
repo: https://github.com/shane-lockhoof07/workout-tracker
color: "#f5a623"
shots:
  - src: ../../assets/projects/workout.png
    alt: The dashboard, with 120 days of training load, fitness by discipline and the next sessions.
  - src: ../../assets/projects/workout-schedule.png
    alt: The weekly training schedule.
---

Swimming, cycling, running, lifting and hiking with a heavy pack are scored on the same fatigue scales. A heavy squat day counts against tomorrow's run, and a loaded hike counts toward a backcountry hunt.

You can drag a session to another day and get a warning rather than a refusal, let a solver rearrange the week, or talk it through with a language model. The model's plan is checked by the same rules as everyone else's.

## The numbers never come from a model

Go computes every number. Models add judgment on top and never do the arithmetic. With no model configured the app falls back to a deterministic planner.

Names are stripped before anything is sent to a model, and a test generated from the route table checks the access policy on every API route.
