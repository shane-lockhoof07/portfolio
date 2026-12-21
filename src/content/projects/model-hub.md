---
title: Model Hub
summary: A job log and queue that lets several apps share one home GPU.
order: 9
stack: [Go, Postgres, Ollama]
repo: https://github.com/shane-lockhoof07/model-hub
color: "#a86cf0"
---

Several of these apps use language models on one desktop graphics card, which can only hold one large model at a time. Model Hub takes their requests, groups them by model and runs them one by one. Large models wait for the night.

It also knows whether the GPU computer is awake and what it has loaded, and keeps a log of jobs so a failed one can be rerun locally or in the cloud. The log itself stores no prompts or outputs.
