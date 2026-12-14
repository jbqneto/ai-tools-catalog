---
name: "Pixelorama"
summary: "An open-source pixel-art editor built with Godot, with layers, animation timelines, tilemaps, palettes and exports for game assets and sprite sheets."
category: "Media & Creative"
resourceType: "Application"
aiInvolvement: "No AI required"
url: "https://orama-interactive.github.io/Pixelorama/"
repository: "https://github.com/Orama-Interactive/Pixelorama"
aliases: ["Orama-Interactive/Pixelorama", "Pixelorama Pixel Art Editor"]
tags: ["Pixel art", "Sprite animation", "Tilemaps", "2D game assets", "Godot", "Animation", "Spritesheets"]
useCases: ["Draw characters, props and textures for 2D games", "Produce frame-by-frame sprite animations and pixel-art effects", "Export sprite sheets and tilemaps for game engines or browser renderers"]
capabilities: ["Layered pixel-art editing with an animation timeline and onion skinning", "Tilemap layers, pixel-art drawing tools, palettes and multiple grids", "Export to image, animation and sprite-sheet formats", "Stable desktop releases and a web version"]
requirements: ["A compatible desktop OS or browser to run a distributed Pixelorama build", "Godot 4.8 or the currently documented engine version only when developing from source", "Compatible asset dimensions, palettes and export formats for the destination game"]
limitations: ["A pixel-art editing application, not a generative AI model", "Web or experimental builds may have stability or file-handling differences from stable desktop releases", "Compatibility of exports, tilemaps and animations should be tested in the target engine", "Free MIT-licensed software does not automatically license third-party brushes, references or artwork"]
verification: "confirmed"
---

## Overview

[Pixelorama](https://github.com/Orama-Interactive/Pixelorama) is an open-source pixel-art editor built in Godot. It supports layered sprite art, timelines, onion skinning, tilemaps, palettes, effects and several export formats useful for games and animation. Its official repository documents desktop downloads and a web edition.

## Integration notes

Pixelorama can author 2D sprites used by PixiJS or other game engines. In the screenshot, a coding agent appears alongside Pixelorama and PixiJS; **Pixelorama itself does not require AI**. The project is MIT licensed. Running its distributed desktop build does not require installing Godot separately; contributing or developing from source does.
