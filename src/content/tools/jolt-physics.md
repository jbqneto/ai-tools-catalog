---
name: "Jolt Physics"
summary: "A multithreaded C++ rigid-body physics and collision-detection library used in 3D games and VR, distinct from the Godot-specific Jolt extension."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "No AI required"
url: "https://github.com/jrouwe/JoltPhysics"
repository: "https://github.com/jrouwe/JoltPhysics"
aliases: ["JoltPhysics", "jrouwe/JoltPhysics", "Jolt Physics Engine"]
tags: ["C++", "3D physics", "Rigid bodies", "Collision detection", "Game engine", "Simulation"]
useCases: ["Integrate performant rigid-body collision simulation into a custom C++ engine", "Prototype game or VR physics features with a documented native physics library", "Evaluate physics performance and multi-core behavior for specific workloads"]
capabilities: ["Rigid-body physics, collision detection and multithreaded simulation", "C++ integration and build/test samples for supported platforms", "Contact constraints, collision filtering and simulation primitives documented upstream"]
requirements: ["Compatible C++ compiler, build tooling and supported CPU/platform target", "Engine integration for rendering, input, character control and application logic", "Profiling, determinism and numerical stability testing against target gameplay"]
limitations: ["A physics library, not a complete game engine, rendering system or AI tool", "Performance and threading benefits vary by simulation complexity and platform", "Upstream Jolt Physics is not the same repository as the already listed Godot Jolt extension", "Platform-specific compiler flags and supported features must be confirmed against current releases"]
verification: "confirmed"
---

## Overview

[Jolt Physics](https://github.com/jrouwe/JoltPhysics) by Jorrit Rouwe is a native C++ library for multicore-friendly rigid-body physics and collision detection. The maintainers describe use in games including *Horizon Forbidden West* and *Death Stranding 2*. It is a reusable physics dependency rather than a finished game engine.

## Distinction from an existing catalog entry

The existing [Godot Jolt extension](https://github.com/godot-jolt/godot-jolt) integrates Jolt into Godot projects, whereas **Jolt Physics** is the upstream standalone library intended for broader C++ engine integration. Both can appear in the catalog without being duplicates.

The official repository distributes its code under the **MIT license**.
