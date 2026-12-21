---
title: Updater
summary: A working Update button for self-hosted apps. It backs the app up, installs the new release, watches it, and puts the old version back if it isn't healthy.
order: 11
stack: [Go, Kubernetes]
repo: https://github.com/shane-lockhoof07/updater
color: "#5ab8f0"
---

Each app shows its own button, and one updater serves them all. An update records the exact images running now, runs the app's own backup, changes the images, then watches it for up to ten minutes. If anything goes wrong, the old images go back and the app is held until a person looks.

Every step is written down before it happens, so an updater killed halfway through finishes the job, or undoes it, when it comes back.

## Powerful, so narrow

Whoever controls an updater controls the apps it can change, so it gets rights only in the namespaces you enroll. Each app's token can do exactly one thing: install that app's newest official release. A caller can't name an image, a repository or a command.
