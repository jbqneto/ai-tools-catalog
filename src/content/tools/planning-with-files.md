---
name: "Planning with Files"
summary: "An agent skill collection for durable Markdown planning, findings and progress tracking across long-running coding and research sessions."
category: "Agents & Automation"
resourceType: "Directory / Collection"
aiInvolvement: "AI ecosystem"
url: "https://github.com/OthmanAdi/planning-with-files"
repository: "https://github.com/OthmanAdi/planning-with-files"
aliases: ["planning-with-files"]
tags: ["Agent Skills","Planning","Context management","Hermes","Claude Code","Codex"]
useCases: ["Resume interrupted development tasks","Record decisions, evidence and completion criteria"]
capabilities: ["Persistent task_plan.md, findings.md and progress.md files","Documented session recovery and completion checks","Host-specific skill and hook integrations"]
requirements: ["Compatible coding agent and writable project workspace","Review host-specific setup and hooks"]
limitations: ["Shared files do not guarantee safe concurrent editing or correct agent decisions","Avoid storing credentials or sensitive information in planning logs","Hooks and recovery behavior vary by host"]
verification: "confirmed"
---

The [project](https://github.com/OthmanAdi/planning-with-files) documents file-based planning and recovery workflows for multiple coding agents. Assign ownership and coordinate writes when several agents share one workspace. Verify host-specific hook behavior before enabling it.
