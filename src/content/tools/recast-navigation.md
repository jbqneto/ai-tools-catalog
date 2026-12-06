---
name: "Recast Navigation"
summary: "An open-source C++ navigation-mesh generation and runtime pathfinding toolkit for game worlds, including agent crowd movement and navmesh streaming."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "No AI required"
url: "https://github.com/recastnavigation/recastnavigation"
repository: "https://github.com/recastnavigation/recastnavigation"
aliases: ["recastnavigation/recastnavigation", "Recast and Detour", "Recast Navigation Mesh"]
tags: ["Game development", "Navigation mesh", "Pathfinding", "C++", "NPC movement", "Crowd simulation", "Recast", "Detour"]
useCases: ["Build navigation meshes for NPC movement from polygonal game environments", "Perform runtime pathfinding and navigation queries for AI-controlled game agents", "Implement crowd steering and navigation-mesh tile streaming in large game levels"]
capabilities: ["Recast automatically generates navigation meshes from level geometry", "Detour provides navigation-mesh loading, spatial queries and pathfinding at runtime", "DetourTileCache and DetourCrowd support tiled navigation and crowd movement", "RecastDemo and debugging utilities support inspection of generated navigation data"]
requirements: ["A C++ toolchain compatible with the project's build requirements", "Game level geometry, correctly configured walkable regions and agent dimensions", "Engine integration code and representative navigation tests for the target game"]
limitations: ["A navigation and pathfinding toolkit, not a complete game engine or visual level editor", "Navigation meshes model walkable areas; they do not replace collision geometry or animation curves", "Dynamic obstacles, tile changes and multiple agent types require deliberate design and performance testing", "Automatic pathfinding does not provide higher-level NPC decision-making, combat logic or behavior trees"]
verification: "confirmed"
---

## Overview

[Recast Navigation](https://github.com/recastnavigation/recastnavigation) is a modular C++ toolkit for game navigation. **Recast** generates navigation meshes from world geometry; **Detour** handles runtime mesh queries and pathfinding. DetourTileCache supports tiled navigation data, and DetourCrowd provides movement and collision-avoidance utilities for multiple agents.

## Scope, integration and license

Recast Navigation is useful for games with traversable 3D terrain and moving NPCs. It does not by itself implement enemy decision-making, quests or animation. The [official documentation](https://recastnav.com/) explains how to build and integrate its modules with a game engine.

The repository uses the **zlib license**, including permission for commercial use subject to its source distribution and attribution-notice conditions. The project's published demo and developer documentation are intended as examples; integration and simulation performance require testing against your game.
