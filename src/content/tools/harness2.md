---
name: "Harness²"
summary: "A research framework for recursively refining an AI agent's runtime instructions, tools, memory and orchestration using execution evidence while keeping model weights fixed."
category: "Agents & Automation"
resourceType: "Library / Framework"
aiInvolvement: "AI ecosystem"
url: "https://harness2.github.io/"
repository: "https://github.com/google-research/harness2"
aliases: ["Harness2","Harness Squared","google-research/harness2"]
tags: ["Agent harness","Recursive improvement","Evaluation","Codex","OpenCode","Research"]
useCases: ["Evaluate alternative agent harness configurations on controlled tasks","Study evidence-based improvements to agent skills and tool guidance","Compare sequential and parallel refinement experiments"]
capabilities: ["Task-level propose, probe and compose refinement","Persistent improvement harness recording adopted configurations and evidence-supported lessons","Eight editable harness components and documented Codex and OpenCode executors","Local deterministic demonstration without model credentials"]
requirements: ["Linux, Python 3.12 and uv for documented setup","Node.js 20+, Google Cloud CLI and benchmark-specific dependencies for model-backed experiments","Configured model access and budget for model-backed runs"]
limitations: ["Research code, not an officially supported Google product","Documented Codex executor disables its sandbox and allows unrestricted network access by default; run in isolated environments with restricted credentials and network","Repeated model calls can increase cost and latency; published gains are benchmark-specific","No automatic guarantee of safe or correct improvements; review changes and evaluate against held-out tasks"]
verification: "confirmed"
---

## Overview

[Harness²](https://github.com/google-research/harness2) accompanies the research preprint [Recursive Agent Harnessing for an Open World](https://arxiv.org/abs/2610.14224). It explores improvements to agent runtime configuration rather than model training. One loop evaluates proposed changes on the current task; a second retains lessons for subsequent tasks. The repository documents both sequential and parallel experiments and an offline deterministic demonstration.

## Evaluation and safety

The project reports improvements on selected professional benchmarks; these are not guarantees of general reliability or lower cost. The documented model-backed workflow uses benchmark-specific dependencies and paid inference. The upstream README explicitly states that executor network access is unrestricted and Codex runs without its sandbox. Use isolated disposable environments, restricted credentials and independent acceptance tests; do not automatically promote candidate changes to production guardrails or permissions.

The repository is Apache-2.0 licensed; third-party benchmark and dataset licenses remain separate. Consult the [setup guide](https://github.com/google-research/harness2/blob/main/docs/SETUP.md) and [experiment guide](https://github.com/google-research/harness2/blob/main/docs/EXPERIMENTS.md) for requirements and reproducibility.
