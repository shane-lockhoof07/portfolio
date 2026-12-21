---
title: Moon Base
summary: A 3D status board for a home server. Every app is a plot on the moon, and its keeper's behavior shows how the app is doing.
order: 1
stack: [Three.js, Go, Python, Kubernetes]
repo: https://github.com/shane-lockhoof07/moon-base
color: "#5ab8f0"
shots:
  - src: ../../assets/projects/moon-base.png
    alt: The moon base with hexagonal plots, robot keepers, silos and a satellite, beside a list of running apps.
---

Apps are found automatically: every Kubernetes Deployment and every Docker container gets a plot, colored by namespace. Satellites are disks, silos are storage volumes, and the hub in the middle is the server itself.

A healthy app's keeper walks around. A struggling one slumps and slows down. `DEGRADED` is the state that plain up/down dashboards miss: a container restarting every few minutes, or one replica out of two not ready.

## Reading the machine without handing it over

Reading a server's health takes root. Disk health needs raw device access, and Docker's socket is root-only. Rather than give a web-facing pod any of that, a small locked-down collector on the host gathers the facts and pushes a few kilobytes to the API every 15 seconds.

The pods have no host access at all, so their namespace can enforce Kubernetes' strictest security profile.
