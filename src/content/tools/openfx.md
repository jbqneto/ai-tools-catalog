---
name: "OpenFX"
summary: "Browser-based pixel art studio for customizable combat effects, weapons, animated HUD components and game screens, with sprite sheet and layered exports."
category: "3D & Interactive"
resourceType: "Application"
aiInvolvement: "No AI required"
url: "https://openfx-vercel.vercel.app/"
repository: "https://github.com/selimagirel/OpenFX"
aliases: ["selimagirel/OpenFX", "OpenFX Pixel Art Studio"]
tags: ["Pixel Art", "Game Development", "VFX", "Spritesheets", "HUD", "Browser", "Open Source"]
useCases: ["Create and tune pixel-art sword trails, spell and attack effects for 2D games", "Prototype animated HUD elements and game menus", "Export transparent frame sequences and atlas metadata for game engines", "Separate weapon animation and effects into aligned layers"]
capabilities: ["Interactive browser editor with customizable pixel-art presets across effects, interfaces and game screens", "Controls for frame count, playback, palettes, glow and particles", "PNG frames, sprite sheets, layered PNG exports and JSON atlas metadata", "Local static-server workflow without a build step"]
requirements: ["Modern browser with JavaScript support", "A local HTTP server when running the source locally", "A game engine or custom runtime to implement interactive behavior"]
limitations: ["Exports visual assets rather than functional game UI or game logic", "Preset count and available collections change with upstream releases", "Some demonstration character art and bundled third-party assets have separate attribution or licensing terms", "Pixel-art aesthetics may not fit non-pixel or high-resolution game art pipelines"]
verification: "confirmed"
---

## Overview

[OpenFX](https://github.com/selimagirel/OpenFX) is a browser-based studio for customizing pixel-art effects and game interfaces. The official README documents game screens, an armory, HUD elements and exports for integrating visual assets into games.

## Export and licensing

Export transparent PNG frames, sprite sheets and atlas JSON; some collections support layered PNG output. Effects and weapons can be exported separately for alignment in a game runtime. The project is MIT licensed, but inspect the included third-party asset licenses and demonstration character art before reuse.

The editor does not implement button behavior, saving, rewards or other gameplay systems. The upstream README describes running the project locally using a simple Python HTTP server, without a package build.
