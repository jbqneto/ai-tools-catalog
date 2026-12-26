---
name: "Blender Anything"
summary: "Agent skill and Python workflow for reconstructing editable Blender environments from phone videos, with camera tracking, real-world scaling and uncertainty labels."
category: "3D & Interactive"
resourceType: "Agent Skill"
aiInvolvement: "Core AI"
url: "https://github.com/TiElixir/blender-anything"
repository: "https://github.com/TiElixir/blender-anything"
aliases: ["TiElixir/blender-anything", "blender-anything", "BlenderAnything"]
tags: ["Blender", "3D Reconstruction", "Video to 3D", "Camera Tracking", "Agent Skills", "Python", "Scene Reconstruction"]
useCases: ["Reconstruct a room or other real-world place in editable Blender geometry from a recorded video", "Match an approximate camera path and lighting to original footage", "Estimate real-world object dimensions using visible reference measurements", "Produce evidence notes that distinguish measured geometry from inferred or guessed details"]
capabilities: ["Agent-guided video analysis and scene rebuilding with Blender scripts", "Camera trajectory and scene scale estimation from reference dimensions", "Lighting and exposure matching", "Object-by-object confidence or uncertainty reporting", "Reusable agent skill with Python scripts and Claude Code plugin installation"]
requirements: ["Blender 5, ffmpeg and Python 3.10 or later according to the upstream README", "A compatible coding agent, such as Claude Code or another agent that reads SKILL.md", "A sufficiently informative video and ideally one or more known dimensions or floor-plan references"]
limitations: ["A generated room is an approximation, not a certified survey or photogrammetric ground truth", "Occluded geometry and unknown dimensions must be estimated or guessed", "Reconstruction accuracy depends on footage quality, visible scale references and the agent's capabilities", "The model provider may receive frames from the video; review privacy requirements before submitting private footage", "Reconstruction is not automatically a game-optimized mesh or an architectural measurement deliverable"]
verification: "confirmed"
---

## Overview

[Blender Anything](https://github.com/TiElixir/blender-anything) is an **agent skill for video-to-Blender scene reconstruction**. A coding agent interprets video frames, estimates camera motion and physical scale, builds editable geometry in Blender and documents what it measured versus what it guessed.

## Setup and practical cautions

The official README specifies **Blender 5**, **ffmpeg** and **Python 3.10+**. Claude Code users can install the plugin from the repository; other compatible agents can load the bundled skill. The source declares an MIT license.

Providing one known reference dimension, such as tile size or door height, helps scale the model. This does **not** make the output a measurement-grade survey. Avoid sending sensitive video to an external model without reviewing the provider's privacy terms.
