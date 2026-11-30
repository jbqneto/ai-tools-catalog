---
title: "Iterative Three.js Fantasy RPG: World, Dragon, Quests, Combat and Polish"
summary: "Five adapted copy-ready prompts for expanding a small Three.js fantasy prototype into a playable RPG, one change at a time."
kind: "workflow"
category: "Game Development"
tags: ["Three.js", "Game Development", "JavaScript", "RPG", "AI Coding", "Browser Game"]
sourceNote: "Independently adapted from five social-media slides by @godofprompt labeled prompts 1–5 of a seven-prompt series. The remaining two prompts were not supplied, and no game or code repository was identified."
relatedUrl: "https://threejs.org/"
---

## What this workflow is

Five screenshots show an **iterative game-building prompt sequence** for a code-generated fantasy RPG rendered with Three.js. They provide the world, a rideable dragon, NPC quests, melee combat, and visual polish. These are user-supplied **prompt ideas**, not a verified executable agent skill or evidence that a complete game was successfully shipped.

The original series calls these prompts 1 through 5 of 7; the last two were **not provided**. The templates below are rewritten for reuse and do not invent the missing steps.

## Before you start

Choose a working folder for a prototype and keep it in version control. Set a practical performance target (for example 30–60 FPS on your intended laptop), avoid copyrighted game assets, and make a backup or commit after each step. The source approach requests one HTML file with Three.js from a CDN; this is an exploratory format, not an ideal production architecture. Test from an appropriate local development server if browser security or module imports require one.

## Prompt 1 — Build the world

~~~text
Create a playable single-page 3D fantasy exploration prototype using
Three.js. Deliver complete HTML/JavaScript source that can be run
locally, with the Three.js version and dependencies identified.

Build an original outdoor world containing green hills, a lake,
a stone bridge, unusual blue-leaf trees, a hilltop castle and a
small village. Use code-generated geometry and materials rather
than external image files. Add a third-person player with WASD
movement, mouse-controlled camera, and Space to jump. Light the
world with a warm late-afternoon atmosphere and soft shadows.

Keep controls responsive and test for console errors and missing
assets. Explain how to run the complete prototype.
~~~

## Prompt 2 — Add a rideable dragon

~~~text
Extend the existing prototype without removing or rewriting working
features. Add an original code-modeled red dragon with articulated
wings and tail.

When the player approaches the dragon, F mounts it. While mounted,
W increases forward flight speed, mouse movement steers, Space
ascends, Shift descends and click produces a visible fire effect.
Press F again to dismount safely. Make the camera follow during
flight and restore the regular camera on landing.

Preserve the world, controls and performance target. Return the
complete updated source and list what you tested.
~~~

## Prompt 3 — Quests, NPCs and HUD

~~~text
Keep the existing world and dragon intact. Add five original quests.
Name-labeled village NPCs open short dialogue when the player is
near and presses E. Track objectives, completion and gold rewards.
Open a quest journal with J.

Add an unobtrusive HUD with health and stamina at the lower left,
a compass near the top, a circular minimap at the lower right,
and the player's gold balance in a readable corner.

Keep the UI legible at desktop and smaller sizes, and make quest
state persist correctly during the current play session. Include
basic tests for quest completion and reward accounting.
~~~

## Prompt 4 — Enemies, combat and boss

~~~text
Extend the current game with third-person melee combat. Left click
attacks with a sword, right click blocks and Q performs a dodge.
Place trolls and skeletons that respond to player proximity and
have readable health indicators. Defeated enemies can drop simple
loot. Add a castle boss with three clearly differentiated attacks;
show a visible warning before each dangerous attack.

Add defeat and respawn behavior and prevent accidental repeated
loot rewards. Keep combat states consistent with movement,
mounted flight and quest progression. Return the full update and
test attack, block, dodge, boss telegraphs and respawn.
~~~

## Prompt 5 — Visual polish without performance regression

~~~text
Improve the existing fantasy RPG's visual presentation while
preserving gameplay and content. Use warm sunset lighting,
long shadows, restrained distance fog, wind-reactive vegetation,
sunlight through trees and a gradual day/night transition with
visible stars and moon.

Add a distinct dark dungeon setting featuring wall torches and
glowing lava fissures. Keep lighting readable and frame times
stable on a normal laptop; prefer inexpensive approximations over
costly volumetric or particle effects.

Profile the project before and after the changes. Keep the
complete source runnable, identify tradeoffs and do not silently
discard previously working systems.
~~~

## Verification and next steps

After each stage, reload the browser project, inspect the console, test controls and check previous mechanics for regressions. Ask the agent for the list of verified behaviors, unverified assumptions and outstanding issues. Preserve earlier prompts as requirements, but allow necessary refactoring if a one-file implementation becomes unwieldy.

For a sustainable project, split rendering, world logic, player controller, AI/combat, quest data and HUD into modules. A game with a boss, quests and mounted flight will benefit from automated tests for critical state transitions and manual playtesting for feel, timing and difficulty.

**Source attribution:** five user-provided screenshots from @godofprompt, showing the world, dragon, quests, combat and visual-style stages. This is an original adaptation; it is not a third-party software package. [Three.js](https://threejs.org/) is the general-purpose rendering library referenced in the source material, not the author or provider of the five prompts.
