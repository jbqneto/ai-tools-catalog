---
name: "Awesome GameDev Agent Skills"
summary: "Collection of 82 game-development agent skills across 12 engines, with an automatic skill router and the v3.0 Game Loop for iterative playable builds and playtesting."
category: "3D & Interactive"
resourceType: "Directory / Collection"
aiInvolvement: "AI ecosystem"
url: "https://github.com/gamedev-skills/awesome-gamedev-agent-skills"
repository: "https://github.com/gamedev-skills/awesome-gamedev-agent-skills"
aliases: ["gamedev-skills/awesome-gamedev-agent-skills", "GameDev Skills Pack"]
tags: ["Agent Skills", "Game development", "Godot", "Unity", "Three.js", "Claude Code", "Codex", "Game Loop", "Playtesting", "Phaser"]
useCases: ["Give a coding agent engine-specific development conventions and task guidance", "Combine game-genre, game-design and engine skills in one project", "Create a playable prototype and iterate through controlled playtest passes with Game Loop", "Tune movement, game feel, shaders, input and debugging in existing Godot, Three.js or Phaser games"]
capabilities: ["82 skills across 12 engines as advertised by the upstream v3.0 README", "Skill router that selects engine and task playbooks based on project context", "Game Loop builds playable games and refines them through playtesting while retaining the engine/version in existing projects", "Game Loop effort presets: Quick Play (up to 3 passes), Arcade (up to 8), Overdrive (up to 16), Insane (up to 32), Ultra (no fixed pass limit)", "Installation paths for Claude Code, Codex, Cursor and other compatible coding agents"]
requirements: ["A coding agent that supports Agent Skills or the repository's documented plugin format", "The actual game engine, project dependencies and runtime for compiling or running produced code", "A review of installed skill instructions, scripts and client compatibility before execution"]
limitations: ["A skill library, not a game engine, a working AI model or a guarantee of generated game quality", "Skills do not supply licenses or execution environments for commercial engines and assets", "Installing every skill may increase agent discovery context; upstream recommends targeted engine bundles when appropriate", "Published counts of skills, engine versions and performance tests are upstream claims and can change over time", "Game Loop is agent-directed and does not guarantee real interactive testing without a usable runtime; higher effort settings can consume substantial tokens and time"]
verification: "confirmed"
---

## Overview

[Awesome GameDev Agent Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) provides modular instructions and a router for AI coding assistants used in game development. Its project describes support for Godot, Unity, Unreal, Three.js, Phaser and several other engines; it also includes genre and discipline playbooks. The v3.0 release advertises 82 skills across 12 engines and introduces **Game Loop**, a workflow that builds a playable game, runs iterative playtests, and improves controls, visuals, sound and challenge. For existing games it is intended to preserve the engine and version.

## Game Loop effort and usage

The upstream README describes **Quick Play** (up to 3 improvement passes), **Arcade** (up to 8, default), **Overdrive** (up to 16), **Insane** (up to 32), and **Ultra** (no fixed pass count). Specify an explicit time or pass budget to prevent uncontrolled token use. The actual tests depend on the agent having access to the game runtime and suitable tooling.

To enable automatic skill routing, the upstream instructions recommend adding this to the agent instruction file (`AGENTS.md`, `CLAUDE.md` or `GEMINI.md` as appropriate):

```text
For any game-development task, load the `router` skill first and follow the skill it points to.
```

## Installation and limitations

The upstream repository documents `npx skills add gamedev-skills/awesome-gamedev-agent-skills`, along with an alternative Claude Code plugin installation. A smaller installation with an engine-specific bundle can reduce unnecessary context. Review any downloaded scripts before execution, and validate generated games with real engine tests and human playtesting.

Project files are Apache-2.0 licensed; third-party engine and asset terms remain separate.
