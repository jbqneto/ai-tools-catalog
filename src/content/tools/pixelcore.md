---
name: "PixelCore"
summary: "An agent skill and dependency-free WebGL2 pixel-art engine for procedurally producing layered, lit stills, seamless loops, animated characters, browser games, UI and short films."
category: "3D & Interactive"
resourceType: "Agent Skill"
aiInvolvement: "AI ecosystem"
url: "https://github.com/xikhar/pixelcore"
repository: "https://github.com/xikhar/pixelcore"
aliases: ["xikhar/pixelcore", "pixelcore Agent Skill", "PixelCore WebGL2"]
tags: ["Pixel art", "Agent Skills", "WebGL2", "2D game development", "Procedural graphics", "Animation", "Lighting", "Game assets", "Node.js"]
useCases: ["Create custom pixel-art scenes and seamless animated loops from text briefs or visual references", "Prototype a playable 2D browser game or pixel-art UI without importing prefabricated sprite sheets", "Produce layered characters, poster artwork and animations with reproducible lighting, movement and export checks"]
capabilities: ["Bundled zero-runtime-dependency WebGL2 engine with depth layers, shapes, materials, computed lighting and motion operators", "Six production routes for stills, loops, films, games, characters and UI", "Agent guidance for translating visual references into procedural scene plans and iterative visual quality checks", "Node tools for capture, screenshots, repeatable headless rendering, recording, GIF/MP4 output and single-file HTML builds"]
requirements: ["A coding agent that supports Agent Skills, such as Claude Code, or an equivalent skill-loading environment", "Node.js 22+ and Chrome/Chromium for the supplied scripts and headless rendering", "A WebGL2-capable browser for interactive previews", "FFmpeg for MP4 or GIF export; without it, the recorder can output PNG frames"]
limitations: ["This is a code-driven Agent Skill and procedural rendering framework, not an online text-to-image model or drag-and-drop pixel editor", "The engine generates content from primitives and does not use premade spritesheets; complex art may require substantial iteration and coding", "Visual quality, seamless-loop closure and runtime performance depend on the brief, implementation and hardware and require independent review", "The gallery distinguishes true engine renders from examples produced with separate image models; not all showcased visuals are native engine output", "Other AI coding agents, render environments and video export workflows may need configuration beyond the documented examples"]
verification: "confirmed"
---

## Overview

[PixelCore](https://github.com/xikhar/pixelcore) combines a reusable **Agent Skill** and a self-contained **WebGL2 pixel-art engine**. An AI coding agent can use its instructions and scripts to construct still images, seamless animation loops, character sheets, small browser games, interface mockups and short films. The rendering approach is procedural: depth planes, surfaces, shapes, materials, lighting and motion operators are composed in code rather than relying on imported spritesheets.

## Installation and setup

The [upstream README](https://github.com/xikhar/pixelcore#install) documents installation into the current coding project or globally:

```sh
npx skills add xikhar/pixelcore
npx skills add xikhar/pixelcore -g
```

A manual option is copying `skills/pixelcore/` to the agent's skill directory. For scripting and headless output, the upstream project requires **Node.js 22+** and **Chrome/Chromium**; interactive output requires a WebGL2-capable browser. **FFmpeg is optional** for MP4/GIF creation and can be omitted if PNG frame output is sufficient.

## Distinction from other pixel-art tools

- [Pixelorama](https://github.com/Orama-Interactive/Pixelorama) is a visual pixel-art editor with timelines and brush-based workflows.
- [Sprite Stacking](https://github.com/danielwh2/sprite-stacking) converts orthographic views into rotatable layered sprites.
- **PixelCore** provides a code-first rendering engine and an AI-agent workflow for constructing original scenes and motion using composable visual primitives.

The project README distinguishes **engine-rendered** gallery images from images made with a separate image-generation model. Neither the gallery nor the bundled QA tools establish a guarantee of fidelity for every user prompt.

**License:** MIT (as declared in the upstream `LICENSE` and `SKILL.md`).
