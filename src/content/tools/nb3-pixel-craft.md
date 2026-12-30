---
name: "NB3 Pixel Craft"
summary: "Agent skill collection for pixel-art characters, 8-direction sprite sheets, pets, scenes, props and layered paper-doll outfits, with grid-clean export tools."
category: "3D & Interactive"
resourceType: "Agent Skill"
aiInvolvement: "Core AI"
url: "https://github.com/cayden970207/nb3-pixel-craft"
repository: "https://github.com/cayden970207/nb3-pixel-craft"
aliases: ["NB3 Pixel Character Craft", "nb3-pixel-character-craft", "cayden970207/nb3-pixel-character-craft", "Nano Banana 3 Pixel Craft"]
tags: ["Pixel Art", "Sprite Sheets", "2D Animation", "Game Development", "Godot", "Phaser", "Agent Skills"]
useCases: ["Generate consistent 8-direction isometric walking sprites for 2D RPG characters", "Create pets, props and pixel-art scenes using compatible scale and perspective", "Build layered clothing variations for reusable animated characters", "Export transparent sprite sheets and metadata for Godot, Unity, Phaser and RPG Maker"]
capabilities: ["Four modular agent skills for characters and pets, scenes, props and paper-doll outfits", "8-direction isometric and 4-direction top-down movement workflows using pose guides and 2-bone IK mannequins", "Lossless pixel-grid extraction, alignment checks and mirrored sprite-sheet assembly", "Starter character styles, CC0 example assets and procedural scene and furniture samples", "Approval-first workflow that previews one character and direction before generating full sets"]
requirements: ["A coding agent capable of reading SKILL.md and executing local scripts", "Access to a compatible image-generation model such as Nano Banana 3 for painted assets", "Python and additional dependencies as described in the selected skill documentation", "Review external generation cost before approving batch operations"]
limitations: ["AI-generated poses can drift and may require rerolls or manual pixel-art correction", "The toolkit produces art and animation assets, not complete game rules or gameplay code", "Quoted per-image costs are author estimates and depend on provider and retries", "Some sample screenshots and promotional art are proprietary and not covered by the CC0 example-asset grant", "Higher-detail sprites and complex outfits may require additional generation passes"]
verification: "confirmed"
---

## Overview

[NB3 Pixel Craft](https://github.com/cayden970207/nb3-pixel-craft) is a collection of four agent skills for making pixel-art game assets: characters and pets, scenes, props, and paper-doll clothing. It was formerly published as **nb3-pixel-character-craft**; the old repository link redirects to this consolidated project.

## Recommended game workflow

Start with a single character at the desired resolution and one approved walking direction. Generate the remaining directions only after inspecting the first result. The pipeline uses pose guides, pixel-grid extraction and sprite-sheet assembly to reduce inconsistencies across frames. The repository documents 32×32, 48×48, 64×64 and 128×128 character styles, plus side-view presets.

The repository also includes scene and prop workflows, layered outfits, and guidance for importing PNG sheets and metadata into common game engines.

## Licensing and costs

The author licenses original code and text under MIT and designated example images under CC0, while explicitly excluding certain screenshots and demonstration art from reuse. The agent skills themselves are free, but painting assets with an external image model may incur usage charges. Confirm asset provenance and provider terms before commercial distribution.
