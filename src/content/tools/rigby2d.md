---
name: "Rigby2D"
summary: "Open-source 2D skeletal animation editor for games and film, with rigging, mesh deformation, lip-sync, engine runtimes and optional MCP automation."
category: "Media & Creative"
resourceType: "Application"
aiInvolvement: "Optional AI"
url: "https://rigby2d.com"
repository: "https://github.com/jaisurya-dev-art/rigby2d"
aliases: ["jaisurya-dev-art/rigby2d", "Rigby 2D"]
tags: ["2D Animation", "Skeletal Animation", "Rigging", "Game Development", "Godot", "Phaser", "PixiJS", "MCP", "Open Source"]
useCases: ["Animate 2D characters for Godot and browser-based games without drawing every frame", "Reuse character rigs and animation clips across game characters", "Create lip-synced scenes and export rendered animation for videos", "Connect an AI coding assistant via the optional MCP server to automate rigging and animation tasks"]
capabilities: ["AutoRig from layered PSD, SVG or Aseprite art into editable bones, joints and meshes", "Inverse kinematics, weighted mesh deformation, constraints and animation curves", "Timeline, dopesheet, graph editor, onion skinning, pose library and retargeting", "2.5D turn and warp deformers, scenes and film workspace with audio and lip-sync", "Export skeleton JSON/.skel and texture atlases, or render PNG sequences, WebM and MP4", "Open-source runtimes for Godot, Unity, Phaser, PixiJS, Defold and other targets", "Optional built-in MCP server and agent skill for AI-assisted workflows"]
requirements: ["Modern browser or desktop environment on Windows, macOS or Linux", "Character artwork prepared for rigging, preferably separated into layers", "Integration with the relevant engine runtime for in-game skeletal animation", "Optional external AI assistant for MCP-driven automation"]
limitations: ["A rigging and animation editor, not an automatic generator of complete character art", "Existing spritesheets may need to be reorganized into layered assets before skeletal rigging", "MCP integration is optional and requires review of permissions before connecting an agent", "Runtime interoperability and format compatibility may vary across engine versions", "Project trademarks and certain demonstration assets are excluded from the dual MIT/Apache-2.0 source license"]
verification: "confirmed"
---

## Overview

[Rigby2D](https://github.com/jaisurya-dev-art/rigby2d) is a free 2D skeletal animation editor that runs in the browser or as a desktop app. It supports bones, meshes, IK, animation timelines, 2.5D warping, scenes, camera work and film export. Animation can be authored manually and offline; AI is not required.

## Game-engine and agent workflows

Its runtimes target engines including Godot, Unity, Phaser and PixiJS, with JSON/.skel and texture atlas support. An optional MCP server and a companion agent skill let external AI coding assistants automate parts of the animation workflow. For game projects, it is best suited to **layered character art** and reusable bone-based movement, rather than automatically converting arbitrary flat sprite sheets into eight hand-drawn directions.

## Licensing

The project offers its source code under **MIT or Apache-2.0** at the user's option. Branding and trademarks are proprietary, and some bundled demonstration art uses separate licenses, including noncommercial terms. Review third-party notices and asset licenses before reuse in commercial products.
