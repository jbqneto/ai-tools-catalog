---
name: "Gemini DemoLab"
summary: "Official Gemini team collection of reusable agent skills for deep research, frontend design, visual research and interactive parallax storytelling."
category: "Developer Tools"
resourceType: "Directory / Collection"
aiInvolvement: "AI ecosystem"
url: "https://github.com/google-gemini/demolab"
repository: "https://github.com/google-gemini/demolab"
aliases: ["google-gemini/demolab", "DemoLab", "Gemini Demo Lab"]
tags: ["Agent Skills", "Gemini", "Frontend Design", "Research", "Visual Design", "Parallax", "Motion"]
useCases: ["Guide coding agents to design polished React or web interfaces", "Orchestrate source-verified deep research with multiple agents", "Create research illustrations, charts and visual reports", "Build scroll-driven 2.5D parallax web storytelling experiences"]
capabilities: ["deep-research skill for multi-agent source checking", "gemini-frontend-design skill for UI composition, typography and motion", "nano-banana-parallax skill for layered 2.5D scrolling experiences", "research-visuals skill for evidence-grounded HTML, SVG and image visuals", "Individual skill installation using npx skills add google-gemini/demolab --skill <name>"]
requirements: ["An agent that supports the Agent Skills format", "Gemini or compatible model access for model-dependent examples and workflows", "For parallax examples, Node.js, sharp, browser rendering and compatible image-generation capabilities may be required"]
limitations: ["A collection of instructions and scripts rather than a standalone visual editor or a single installable application", "Some workflows depend on specific Gemini model capabilities or external services", "Generated research and visuals still require verification and accessibility checks", "Performance numbers in the upstream README are author-reported evaluations, not independently verified benchmarks"]
verification: "confirmed"
---

## Overview

[Gemini DemoLab](https://github.com/google-gemini/demolab) publishes reusable agent skills from the Gemini team. Its documented skills include **deep-research**, **gemini-frontend-design**, **nano-banana-parallax**, and **research-visuals**.

## Getting started

Install one skill with `npx skills add google-gemini/demolab --skill gemini-frontend-design`, or list available skills using `npx skills add google-gemini/demolab --list`. These are **agent workflow instructions**, not a hosted UI builder or a guarantee of Gemini-specific features in other models.

For UI motion, distinguish its parallax storytelling skill from a general-purpose React animation component registry such as [UIArc](https://github.com/kuratlielia/uiarc).
