---
title: HSA Receipt Tracker
summary: Keeps Health Savings Account receipts, works out which lines qualify, and finds the ones you can still reimburse yourself for.
order: 5
stack: [Go, Vue, Python, SQLite]
repo: https://github.com/shane-lockhoof07/hsa_tracker_app
color: "#a86cf0"
shots:
  - src: ../../assets/projects/hsa.png
    alt: A dental receipt beside its reading, with a correction suggested by the overnight model.
  - src: ../../assets/projects/hsa-receipts.png
    alt: The list of receipts.
---

Upload a photo or PDF. A vision model itemizes it and decides which lines are eligible under IRS Publication 502, with a reason for each. On a mixed receipt only the qualifying lines count, with the tax split to match.

When you want money out of the account, enter an amount. The app picks unused receipts that come closest without going over, oldest first.

## Checked twice, by a model and then by you

A stronger model rereads each receipt overnight. If you have already checked one, it can only suggest a change. Corrections are saved as labeled examples, which can later be used to evaluate or train a small local model.
