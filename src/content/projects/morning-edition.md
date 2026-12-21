---
title: The Morning Edition
summary: A short personal newspaper, written overnight by a language model running at home and ready at breakfast.
order: 4
stack: [Go, SQLite, Ollama, Kubernetes]
repo: https://github.com/shane-lockhoof07/morning-newspaper
color: "#45b5aa"
shots:
  - src: ../../assets/projects/morning-edition.png
    alt: The front page in demo mode, with the weather and a technology section of sample stories.
---

Each night it gathers news feeds, searches for the subjects you care about, checks the weather and, if you allow it, reads your calendar and mail. A model turns all that into a front page and a section per subject. When you finish reading, there is nothing more to scroll.

Calendar and mail are only ever read by your own model. A cloud model is optional, off by default, and limited to what you allow.

## It learns, and shows you what it learned

Every story has "More like this" and "Less like this". Once a week the app writes down what it has picked up about your taste, in a note you can read and edit.

## A paper either way

If the model isn't available overnight, you still get a plain edition with headlines and summaries as published. It works without JavaScript, and there is an e-reader page and an EPUB download.

The screenshot is demo mode, which uses sample stories and no model, so it shows the plain edition.

Inspired by [kobo-morning-paper](https://github.com/jstriblet/kobo-morning-paper).
