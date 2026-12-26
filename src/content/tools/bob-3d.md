---
name: "Bob"
summary: "Compact scriptable 3D modeling, lighting, animation and CPU rendering engine designed for AI agents, with geometry diagnostics and GLB/STL exports."
category: "3D & Interactive"
resourceType: "CLI / Developer Tool"
aiInvolvement: "AI ecosystem"
url: "https://github.com/Bndrwe/bob"
repository: "https://github.com/Bndrwe/bob"
aliases: ["Bndrwe/bob", "Bob 3D", "Bob 3D Engine"]
tags: ["3D Modeling", "Rendering", "AI Agents", "MCP", "GLB", "STL", "Procedural Geometry", "CPU Rendering"]
useCases: ["Have an agent build and revise procedural 3D models from short scripts", "Generate 3D objects for games, visualization or 3D printing", "Render still images or animations with physically based lighting", "Automatically inspect mesh geometry and repair common modeling errors"]
capabilities: ["Compact domain-specific scripting interface documented by bob spec", "Geometry checks for watertight solids, holes, size, volume and near-contact gaps", "CPU path-traced rendering with physically based materials and lighting", "Character skeletons and animation clip export as documented upstream", "MCP server and batch generation workflows", "Export to GLB, STL, OBJ and 3MF and image or animation outputs"]
requirements: ["Download the supported official binary or follow the upstream platform-specific installation instructions", "Use a shell-capable agent or MCP-compatible host for automated generation", "CPU and memory capacity appropriate to scene complexity and render quality", "For some platforms, Docker or WSL may be needed according to the README"]
limitations: ["Procedural geometry generation is not equivalent to unrestricted text-to-3D diffusion or photo-to-3D reconstruction", "Complex organic assets and high-end game-ready topology may require manual cleanup or other tools", "Performance comparisons are upstream-reported benchmarks and not a universal Blender speed guarantee", "Render speed and quality depend on scene complexity and CPU resources", "Review the repository license and binary distribution terms before commercial deployment"]
verification: "confirmed"
---

## Overview

[Bob](https://github.com/Bndrwe/bob) is a **scriptable 3D modeling and rendering engine built for AI agents**. The agent generates concise Bob scripts, runs them, reads geometry validation feedback and corrects mistakes. It can output meshes and renders, including GLB models for game-engine workflows and STL for 3D printing.

## Agent workflow

The project documents the `bob spec` command as a compact language reference, a CLI for scene creation and an optional [MCP integration](https://github.com/Bndrwe/bob/tree/main/tools/mcp). It includes geometry diagnostics, a CPU path tracer and animation support. For interactive previews and installation requirements, follow the [official README](https://github.com/Bndrwe/bob).

**Distinction:** Bob constructs procedural models; [Blender Anything](https://github.com/TiElixir/blender-anything) attempts to reconstruct real spaces from footage. The README's speed claims are based on its own benchmark, not a guarantee for all Blender workloads.
