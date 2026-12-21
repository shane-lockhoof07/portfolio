---
title: TBR
summary: A to-be-read list that fills itself. Screenshot a book recommendation, drop it in a photo album, and the book appears on your shelf.
order: 3
stack: [Vue, Python, FastAPI, SQLite]
repo: https://github.com/shane-lockhoof07/tbr_app
color: "#e873b5"
shots:
  - src: ../../assets/projects/tbr.png
    alt: Book covers standing on wooden shelves in the To Be Read list.
  - src: ../../assets/projects/tbr-review.png
    alt: Reviewing an automatically added book beside the screenshot it came from.
---

The app watches an album in a self-hosted [Immich](https://immich.app) photo library. Each new screenshot goes to a vision model, which lists the books it can see. Covers and details come from [Open Library](https://openlibrary.org).

## Fast now, better overnight

A quick, cheap model adds the books straight away. Overnight, a stronger one reads the same screenshot again. It fixes misreads, adds books the first pass missed, and flags any that were never there.

It won't touch a book a person has already checked. It leaves a suggestion instead, with the screenshot and both readings side by side.

Book covers in the screenshots belong to their publishers.
