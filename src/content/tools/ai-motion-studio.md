---
name: "AI Motion Studio"
summary: "Agent-oriented control plane combining 38 external open-source tools for motion graphics, 3D/CAD, video, editing, captions and audio."
category: "Media & Creative"
resourceType: "Directory / Collection"
aiInvolvement: "AI ecosystem"
url: "https://github.com/gmidave/ai-motion-studio"
repository: "https://github.com/gmidave/ai-motion-studio"
aliases: ["gmidave/ai-motion-studio", "GMIDave AI Motion Studio"]
tags: ["Agent Skills", "Motion Graphics", "3D", "Blender", "Remotion", "FFmpeg", "Audio", "Video Editing"]
useCases: ["Route Claude Code, Codex or Cursor tasks to appropriate motion, 3D and audio tools", "Bootstrap reusable Remotion, Three.js, Manim and Motion Canvas projects", "Automate captions, mastering, background removal and mesh inspection", "Compose CPU-first motion graphics pipelines without installing all GPU-heavy dependencies"]
capabilities: ["Catalog and setup profiles for 38 external tools", "Six agent skills covering motion, 3D/CAD, AI video, editing, subtitles and audio", "AGENTS.md and CLAUDE.md agent-routing guidance", "Starter templates and scripts for media-processing workflows", "Optional Blender MCP integration"]
requirements: ["Compatible coding agent for guided use", "Node.js, Python, FFmpeg or Blender depending on chosen workflow", "NVIDIA CUDA GPU for some AI video and 3D generation tools", "Review setup/install.sh and upstream scripts before running"]
limitations: ["An orchestration and starter-kit repository, not a unified 38-tool application", "Tools are installed from separate upstream repositories and retain their own licenses", "Several referenced models and tools impose commercial, geographic or hardware restrictions", "The repository's MIT license does not override restrictions on external tools", "Actual render quality, automation reliability and setup have not been independently tested"]
verification: "confirmed"
---

## Overview

[AI Motion Studio](https://github.com/gmidave/ai-motion-studio) collects 38 motion graphics, 3D/CAD, AI video, editing and audio projects under a common agent-guided workflow. Its `AGENTS.md`, `CLAUDE.md` and six modular skills direct coding agents to the appropriate engine. The project includes installation profiles, sample templates and scripts for mastering, captioning, background cutouts and mesh inspection.

## Recommended starting point

The upstream README recommends a lightweight **core** setup built around HyperFrames, Remotion and FFmpeg, with optional Three.js, Blender MCP and GPU-dependent 3D/AI-video tools. This is a practical reference for code-driven media workflows, but is not a turnkey video generator.

## License and safety

The kit declares MIT licensing for its own original content; dependencies retain their individual terms. Notably, some model weights are noncommercial, and some projects have territorial or business-use restrictions. Inspect `setup/install.sh`, `THIRD_PARTY_NOTICES.md` and the specific upstream project before installing or commercializing a workflow.
