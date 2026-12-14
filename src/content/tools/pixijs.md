---
name: "PixiJS"
summary: "A fast JavaScript 2D rendering framework with WebGL and WebGPU support for interactive browser games, graphics, animations and interface effects."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "No AI required"
url: "https://pixijs.com/"
repository: "https://github.com/pixijs/pixijs"
aliases: ["pixijs/pixijs", "Pixi.js", "pixi.js"]
tags: ["2D rendering", "JavaScript", "TypeScript", "WebGL", "WebGPU", "Web games", "Animation"]
useCases: ["Render interactive 2D scenes and pixel-art games on the web", "Build animated graphics, particles and complex visual UI effects", "Integrate asset loading and sprite rendering into a browser game pipeline"]
capabilities: ["WebGL and WebGPU rendering backends", "Sprite graphics, texture handling, filters, masking, and asset loading", "Pointer, multi-touch and other browser interaction support", "JavaScript and TypeScript APIs with npm project setup"]
requirements: ["A JavaScript/TypeScript web project and a compatible browser environment", "Node.js and npm or an equivalent package manager for normal project integration", "Supported GPU/browser features and graceful fallback when WebGPU is unavailable"]
limitations: ["A 2D rendering library, not a 3D modeler or complete game engine", "Gameplay logic, collision, networking and editing workflows need separate implementations", "Performance varies with texture memory, batching, draw calls and target hardware", "AI agents can write PixiJS code, but PixiJS itself is not an AI model"]
verification: "confirmed"
---

## Overview

[PixiJS](https://pixijs.com/) is a JavaScript rendering framework for accelerated 2D graphics. The official repository offers a modern API for sprites, assets, graphics, masks, filters, effects and browser input. It uses WebGL and WebGPU backends and is distributed on npm as `pixi.js`.

## Game workflow

PixiJS can display sprites exported from tools like Pixelorama. The screenshot's illustrated workflow uses AI assistance to write code, but the rendering framework itself does not infer assets or create gameplay automatically. It is MIT licensed. See the [official guide](https://pixijs.com/8.x/guides) for setup and current API details.
