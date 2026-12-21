---
title: Personal Finances
summary: A household ledger that imports card statements, suggests categories from your own history, and shows spending against budget.
order: 6
stack: [Vue, Python, FastAPI, Postgres]
repo: https://github.com/shane-lockhoof07/personal-finances
color: "#3fb97c"
shots:
  - src: ../../assets/projects/finances.png
    alt: Monthly spending against budget, with made-up demo data.
  - src: ../../assets/projects/finances-categorize.png
    alt: Categorizing transactions, with a suggestion for each.
---

Drop in a statement from any of six card issuers and the app works out which one it is. Duplicate rows are skipped, so overlapping exports are safe. Cards can also be linked through [SimpleFIN](https://www.simplefin.org), so posted transactions arrive daily on their own.

Most category suggestions come from what you chose last time for that vendor, which is free and usually right. A model is only asked about vendors the history doesn't know, and nothing is categorized until a person accepts it. For vendors you always file the same way, a rule does it as transactions arrive, and the app suggests rules from your own history.

There are also views for net worth, a 45-day cash schedule, stock vesting and a retirement forecast. Every figure in these screenshots is generated.
