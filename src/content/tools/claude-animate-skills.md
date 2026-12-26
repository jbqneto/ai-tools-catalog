---
name: "Claude Animate Skills"
summary: "A six-skill Claude Code animation pack for producing short vertical explainers with motion graphics, stick figures, 3D product breakdowns, routes, charts, and an optional AI-video service."
category: "Media & Creative"
resourceType: "Directory / Collection"
aiInvolvement: "AI ecosystem"
url: "https://github.com/maverickmaltin/claude-animate-skills"
repository: "https://github.com/maverickmaltin/claude-animate-skills"
aliases: ["6 Claude skills to animate anything", "Maverick's Claude animation skills", "maverickmaltin/claude-animate-skills"]
tags: ["Claude Code", "Agent Skills", "Motion graphics", "Vertical video", "Animation", "Product explainer", "Maps", "Charts"]
useCases: ["Create educational short-form videos from numbers, maps, graphics or product diagrams", "Render short animations programmatically from structured prompts and JSON specifications", "Prototype different visual styles for Reels, Shorts and social-media explainers"]
capabilities: ["Six separate skills: zachdfilms, minimal-graphics, stick-figure, breakdown, map-route, and graph", "Local rendering of browser-based animations to portrait MP4 with Playwright and FFmpeg for five skills", "Illustrated product breakdowns via Three.js, maps via MapLibre with public map data, and chart animations from supplied values", "An optional Higgsfield-connected generative video workflow for the zachdfilms skill"]
requirements: ["A Claude Code environment or a compatible agent that can load and execute the supplied Agent Skills", "Python 3.8+, Playwright and a Chromium browser, plus FFmpeg or equivalent for local MP4 export", "Network access and correct map attribution for the map-route skill", "A Higgsfield account, integration and paid credits for zachdfilms"]
limitations: ["The repository provides skills and executable scripts rather than a standalone visual editing application", "The five code-rendered skills can run locally but still require a suitable Claude environment and dependencies; they are not zero-cost in every deployment", "Higgsfield generation is externally hosted, costs credits, and depends on provider capabilities and availability", "The map-route skill queries external community geocoding/routing services and must preserve open-map attribution", "Skill execution depends on the client sandbox; a browser or local MP4 export may not work inside web chat"]
verification: "confirmed"
---

## Overview

[Claude Animate Skills](https://github.com/maverickmaltin/claude-animate-skills) is a collection of six separately installable Agent Skills for producing short videos from structured descriptions. The repo contains actual `SKILL.md` files, example JSON specifications, HTML templates, and Python render scripts. It documents 1080×1920 MP4 output and typical short clips.

| Skill | Purpose |
| --- | --- |
| `/minimal-graphics` | Minimalist shapes and moving dots for visual explanations |
| `/stick-figure` | Cartoon explainers with stick-figure characters |
| `/breakdown` | 3D product rotation, exploded components and labels |
| `/map-route` | Animated route between named places on a 3D map |
| `/graph` | Build-on-screen charts from actual input data |
| `/zachdfilms` | AI-generated cinematic 3D what-if shots using Higgsfield credits |

## Installation and boundaries

The official README explains a project installation into `~/.claude/skills` or importing individual skill ZIPs, as well as running a Python render script after installing Playwright, a browser and FFmpeg. **Review scripts before execution**. Local rendering of five skills is different from the paid online generative-video path used by `/zachdfilms`. Map rendering contacts external OpenStreetMap-related services and requires attribution.

Code is MIT licensed; third-party fonts, map tiles and data, and hosted model outputs have their own licensing or service terms. A published social-media demo is not evidence that every skill works unchanged in every Claude client.

## Related workflow and source

The separate [Google Docs guide — “6 Claude skills to animate anything”](https://docs.google.com/document/d/112jXcmKrUYgrLdfMihCD9QOpkEL23LnfUN41kcGu6CI/edit?usp=sharing) offers concrete prompts and 100 example animation ideas. The catalog also includes a companion copy-ready workflow under **Prompts & Workflows**.
