---
name: "Sprite Stacking"
summary: "An agent skill and Python toolchain that converts four orthographic pixel-art views into layered, rotatable pseudo-3D sprites and previewable sprite sheets."
category: "3D & Interactive"
resourceType: "Agent Skill"
aiInvolvement: "AI ecosystem"
url: "https://github.com/danielwh2/sprite-stacking"
repository: "https://github.com/danielwh2/sprite-stacking"
aliases: ["danielwh2/sprite-stacking"]
tags: ["Pixel art","Sprites","Game development","Python","Agent Skills"]
useCases: ["Produce rotating props for isometric or retro games","Convert orthographic pixel-art views into reusable sprite layers"]
capabilities: ["Four-view volume carving with NumPy and Pillow","PNG slice strips, browser turntable and 16-direction PNG export","Optional normal and emissive maps"]
requirements: ["Python 3, Pillow and NumPy","Four consistent orthographic views; compatible agent for skill workflow"]
limitations: ["Approximate visual-hull reconstruction is not a full 3D mesh","Inconsistent views can produce artifacts and require manual correction","MIT code does not establish rights to input or generated artwork"]
verification: "confirmed"
---

The [upstream repository](https://github.com/danielwh2/sprite-stacking) documents a deterministic slicer and browser viewer. An agent can draw the four views programmatically or use supplied artwork; an external image model is optional. The result is a layered sprite rather than a conventional rigged mesh. The README declares MIT licensing.
