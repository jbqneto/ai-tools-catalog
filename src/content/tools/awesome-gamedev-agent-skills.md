---
name: "Awesome GameDev Agent Skills"
summary: "An open-source collection of game-development Agent Skills and a routing skill for Godot, Unity, Unreal, Three.js and other game engines."
category: "3D & Interactive"
resourceType: "Directory / Collection"
aiInvolvement: "AI ecosystem"
url: "https://github.com/gamedev-skills/awesome-gamedev-agent-skills"
repository: "https://github.com/gamedev-skills/awesome-gamedev-agent-skills"
aliases: ["gamedev-skills/awesome-gamedev-agent-skills", "GameDev Skills Pack"]
tags: ["Agent Skills", "Game development", "Godot", "Unity", "Three.js", "Claude Code", "Codex"]
useCases: ["Give a coding agent engine-specific development conventions and task guidance", "Combine game-genre, game-design and engine skills in one project", "Test skills for game mechanics, assets, shaders and debugging workflows"]
capabilities: ["Skill router that selects engine and task playbooks based on project context", "Separate engine, genre and discipline skill groups including Three.js, Godot, Unity and Unreal", "Installation paths for multiple compatible coding agents using the Agent Skills format"]
requirements: ["A coding agent that supports Agent Skills or the repository's documented plugin format", "The actual game engine, project dependencies and runtime for compiling or running produced code", "A review of installed skill instructions, scripts and client compatibility before execution"]
limitations: ["A skill library, not a game engine, a working AI model or a guarantee of generated game quality", "Skills do not supply licenses or execution environments for commercial engines and assets", "Installing every skill may increase agent discovery context; upstream recommends targeted engine bundles when appropriate", "Published counts of skills, engine versions and performance tests are upstream claims and can change over time"]
verification: "confirmed"
---

## Overview

[Awesome GameDev Agent Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) provides modular instructions and a router for AI coding assistants used in game development. Its project describes support for Godot, Unity, Unreal, Three.js, Phaser and several other engines; it also includes genre and discipline playbooks.

## Installation and limitations

The upstream repository documents `npx skills add gamedev-skills/awesome-gamedev-agent-skills`, along with an alternative Claude Code plugin installation. A smaller installation with an engine-specific bundle can reduce unnecessary context. Review any downloaded scripts before execution, and validate generated games with real engine tests and human playtesting.

Project files are Apache-2.0 licensed; third-party engine and asset terms remain separate.
