---
title: Storage Monitor
summary: One page that says whether your data would survive a drive failure right now.
order: 7
stack: [Go, Python, Kubernetes]
repo: https://github.com/shane-lockhoof07/storage-monitor
color: "#ef6a5f"
shots:
  - src: ../../assets/projects/storage-degraded.png
    alt: The dashboard warning about a degraded array and a failing disk, with made-up demo data.
  - src: ../../assets/projects/storage.png
    alt: The same dashboard with everything healthy.
---

It watches a RAID mirror and the health of each disk behind it, including the sector counts that tend to climb before a drive fails. During a rebuild it shows progress and the time left.

The page is rendered on the server by Go, with a few lines of JavaScript for refreshing. As with [Moon Base](/projects/moon-base/), the app never touches a disk: a small collector on the host reads them and posts a report.
