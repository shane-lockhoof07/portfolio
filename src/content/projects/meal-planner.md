---
title: Meal Planner
summary: Plans a household's week of dinners around batch cooking, then writes one grocery list in aisle order.
order: 10
stack: [Go, Postgres, Mealie, Vikunja]
repo: https://github.com/shane-lockhoof07/meal-planner
color: "#e0a13a"
---

On Thursday it asks for requests ("tacos on Friday", "out on Tuesday", "use up the spinach") in a shared [Vikunja](https://vikunja.io) list. That night it drafts next week in [Mealie](https://mealie.io), and on Saturday the groceries arrive in Vikunja.

Dinners from Sunday to Thursday are made double, for lunch the next day, and staples are cooked twice a week so nothing is eaten more than three days after it was made. The rules weigh what hasn't been eaten lately, weekly targets such as two fish dinners, and time on weeknights.

## The rules have the last word

A model can read the requests and pick from a shortlist, but the rules check its answer. If it hasn't answered by morning, the rules plan the week alone. Anything a person added or changed in the plan stays.

## One list, not nine recipes

The same food is added up across recipes, with volumes and weights combined. "Scallion" and "green onion" count as one item, and "3 cups cooked rice" becomes the amount of rice to buy. Seasonings and other things you probably have share one "Check at home" item.
