---
name: "Terrain3D"
summary: "A C++ GDExtension terrain editor for Godot 4 with sculpting, terrain painting, heightmap import, foliage, and multiple levels of detail."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "No AI required"
url: "https://github.com/TokisanGames/Terrain3D"
repository: "https://github.com/TokisanGames/Terrain3D"
aliases: ["TokisanGames/Terrain3D", "Godot Terrain3D"]
tags: ["Godot", "3D terrain", "Heightmaps", "GDExtension", "Foliage", "Worldbuilding"]
useCases: ["Create large editable landscapes for Godot 4 games", "Import terrain heightmaps from existing terrain-generation tools", "Sculpt terrain and paint textures, foliage and surface properties within an engine project"]
capabilities: ["C++ GDExtension compatible with official Godot 4 builds", "Terrain sculpting, holes, texture painting, surface colors and wetness", "Multiregion landscapes, foliage instancing and level-of-detail features"]
requirements: ["A supported Godot 4 version and compatible Terrain3D release", "Appropriate source heightmaps or in-editor terrain editing workflow", "GPU memory, texture and terrain-streaming budgets suited to the target world"]
limitations: ["Primarily heightmap/landscape-oriented, not equivalent to volumetric destructible voxel terrain", "Very large worlds, foliage density and texture counts require optimization and testing", "Engine-version compatibility and installation details should be checked against upstream documentation", "An interactive world-building addon, not a standalone AI scene generator"]
verification: "confirmed"
---

## Overview

[Terrain3D](https://github.com/TokisanGames/Terrain3D) adds editable heightmap-based terrain to Godot 4 through a C++ GDExtension. It supports sculpting, texture painting, surface effects, imported heightmaps and instanced foliage for broad outdoor environments.

## Distinction from Voxel Tools

Terrain3D is geared toward high-performance landscapes and heightmap workflows. [Voxel Tools](https://github.com/Zylann/godot_voxel) is the different volumetric approach for features such as tunnels and destructible 3D rock. The Terrain3D code is MIT-licensed; see its [installation guide](https://terrain3d.readthedocs.io/en/stable/docs/installation.html) for supported versions.
