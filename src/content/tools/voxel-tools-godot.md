---
name: "Voxel Tools for Godot"
summary: "A Godot 4 C++ module and GDExtension for streaming, sculpting, and destructively editing blocky or smooth volumetric 3D terrain."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "No AI required"
url: "https://github.com/Zylann/godot_voxel"
repository: "https://github.com/Zylann/godot_voxel"
aliases: ["Voxel Tools", "Zylann/godot_voxel", "godot_voxel"]
tags: ["Godot", "Voxel", "Terrain", "3D", "Destructible worlds", "GDExtension"]
useCases: ["Build cave systems and tunnels in editable volumetric terrain", "Implement voxel digging, destruction and block-based game worlds", "Experiment with streamed smooth terrain or Minecraft-style voxel meshes"]
capabilities: ["Realtime terrain edits during gameplay, including overhangs and tunnels", "Blocky and smooth mesh generation with streaming and terrain LOD features", "Physics integration and custom voxel generation and storage interfaces"]
requirements: ["Godot Engine 4 with a compatible extension build or custom engine module", "Version-matched binaries and platform support checked against upstream releases", "Programming and performance testing for world streaming and edit persistence"]
limitations: ["Not an AI model and not a standalone world-building app", "Voxel volumes have different memory, storage and performance characteristics from heightmap terrain", "Binary distributions and module compatibility depend on specific Godot releases", "Do not confuse this volumetric voxel system with the separately listed Terrain3D heightmap-based terrain addon"]
verification: "confirmed"
---

## Overview

[Voxel Tools for Godot](https://github.com/Zylann/godot_voxel) is a C++ module and extension for volumetric Godot 4 terrain. Unlike a conventional heightmap, its world representation supports caves, arches, tunnels and direct removal of terrain during gameplay. Features include streaming, blocky voxel meshes and smooth LOD terrain.

## Installation and license

Use the [official installation guide](https://voxel-tools.readthedocs.io/en/latest/getting_the_module/) to select an extension or module build compatible with the target engine version. The project is MIT-licensed. Terrain and collision performance must be measured using the actual world scale and edit rate.
