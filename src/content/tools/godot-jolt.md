---
name: "Godot Jolt"
summary: "A Godot extension integrating the Jolt 3D physics engine, with specialized joint behavior and a maintenance-oriented lifecycle since built-in Godot integration."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "No AI required"
url: "https://github.com/godot-jolt/godot-jolt"
repository: "https://github.com/godot-jolt/godot-jolt"
aliases: ["godot-jolt/godot-jolt", "Jolt Physics for Godot"]
tags: ["Godot", "Jolt Physics", "Physics engine", "3D", "GDExtension"]
useCases: ["Evaluate alternative 3D physics behavior in Godot projects", "Use Jolt-specific joint functionality when required by a supported extension version", "Compare physics performance, stability and compatibility for game prototypes"]
capabilities: ["Native extension implementation of Godot's 3D physics interface", "Jolt-based rigid body and character-related simulation through familiar Godot nodes", "Optional Jolt-specific joint implementations and configuration options"]
requirements: ["A compatible Godot project and extension release when using the standalone addon", "Selection of the appropriate physics backend in Godot project settings", "Regression testing for collisions, joints and physics behavior on the target engine version"]
limitations: ["Jolt has been integrated into the Godot engine since 4.4; new projects should assess the built-in backend before installing an additional extension", "The separate extension is in maintenance mode and may eventually be archived", "The upstream README supports only specified Godot versions for the extension, which should be checked before installation", "The project expressly does not guarantee deterministic physics; do not rely on it for lockstep networking"]
verification: "confirmed"
---

## Overview

[Godot Jolt](https://github.com/godot-jolt/godot-jolt) is the independent native Godot extension for the Jolt Physics engine. It supports Godot-style 3D physics nodes while exposing several additional options for joints.

## Current integration status

As documented by the maintainers, **Jolt is also a built-in engine module starting with Godot 4.4**. The separate extension is maintained mainly for bug fixes, because the built-in module is intended to supersede it. The standalone extension currently documents support for Godot **4.3–4.6**; check current releases before attempting installation. It is not a guaranteed performance upgrade in every workload.

The code is MIT-licensed, subject to listed third-party licenses.
