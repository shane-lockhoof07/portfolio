---
title: Capture
summary: Say a thought to Siri and find it as a tidy task, sorted by a language model running at home.
order: 8
stack: [Go, Postgres, Ollama]
repo: https://github.com/shane-lockhoof07/capture
color: "#5ab8f0"
---

"Remind me to call the dentist next week about the cleaning" becomes *Call the dentist about the cleaning*, in the Health project, due Monday.

The raw text is saved as a task in [Vikunja](https://vikunja.io) before any model sees it, so nothing is lost when the computer running the models is asleep. A small model tidies it up soon after, and a larger one checks the day's captures overnight.

If you edit a task before a model gets to it, your version stays and the model's suggestion is added as a comment.
