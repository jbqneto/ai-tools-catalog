---
title: "Six Claude Animation Skills: From Idea to Vertical MP4"
summary: "A practical, source-linked workflow for six Claude animation skills: explainers, minimalist motion, product breakdowns, animated routes, data charts and generated 3D shots."
kind: "workflow"
category: "Motion Design"
tags: ["Claude Code", "Agent Skills", "Shorts", "Reels", "Motion Graphics", "3D", "Maps", "Charts"]
sourceNote: "Based on the supplied Google Docs guide titled '6 Claude skills to animate anything', credited to Maverick Maltin's official repository. Prompts are concise adaptations, not a claim that renders were run by this catalog."
relatedUrl: "https://github.com/maverickmaltin/claude-animate-skills"
---

## What you get

This workflow covers six separate Agent Skills distributed by [Maverick Maltin](https://github.com/maverickmaltin/claude-animate-skills). The accompanying [Google Docs guide](https://docs.google.com/document/d/112jXcmKrUYgrLdfMihCD9QOpkEL23LnfUN41kcGu6CI/edit?usp=sharing) contains **100 suggested animation topics**, organized into six groups. It is the place to browse the full idea library; the examples below are short starter briefs.

The official repository documents short portrait clips at **1080×1920**. Treat the results as *software-generated animation*, not as an instant guaranteed high-quality video.

## Set up the environment

1. Inspect the [source repository](https://github.com/maverickmaltin/claude-animate-skills), particularly `SKILL.md` and the Python render scripts. Check the current release and prerequisites before running installation commands.
2. Follow the upstream README to install the six folders into `~/.claude/skills` for Claude Code, or use one of the packaged release archives. Start a new session to load the commands.
3. For locally rendered videos, install **Python 3.8+**, **Playwright**, a Chromium-compatible browser and **FFmpeg**. The project offers a `--check` option in the graph render script to inspect missing dependencies.
4. Work inside a dedicated project directory, specify your own dimensions, timing, brand colors and output name, then inspect the MP4. Revise any mistaken labels, proportions, map paths or figures.

**Costs:** five code-driven skills are described as free to render locally, subject to your agent/runtime costs. `/zachdfilms` uses Higgsfield/Seedance credits, so it is **not free**. `/map-route` uses external mapping services; avoid treating those requests as offline or private.

## Six starter commands

### 1. Minimalist motion explainer

~~~text
/minimal-graphics Explain compound interest starting with 1,000,
showing how small yearly gains add up. Clean cream background,
black typography, one accent color, readable values,
and a smooth 6-second vertical animation.
~~~

### 2. Stick-figure explainer

~~~text
/stick-figure Why do we procrastinate?
Use two original stick figures, one clear action per beat,
short speech bubbles and an easy-to-follow vertical composition.
~~~

### 3. Product exploded view

Attach your own product reference or specify the product type. The geometric model may be illustrative rather than engineering-accurate.

~~~text
/breakdown Show a mechanical keyboard rotating, then separating
into keycaps, switches, plate, circuit board and enclosure.
Keep a consistent viewpoint and readable component labels.
~~~

### 4. Animated route

Supply unambiguous endpoints and the city. Routes need verification and the map attribution must remain visible.

~~~text
/map-route Animate a walking route from the Eiffel Tower to
the Louvre in Paris. Show both pins, a clear moving path and
legible place labels without hiding map attribution.
~~~

### 5. Data graph

Use verified data and labels; do not make up missing series points.

~~~text
/graph Create a 6-second vertical animated bar chart from
these values: January 200, February 350, March 500.
Keep the axis honest, show the numbers on screen and end
on a readable chart.
~~~

### 6. Generated 3D what-if scene (paid provider)

This skill calls an external generation service and can consume credits. It does not create local photoreal 3D assets from code alone.

~~~text
/zachdfilms What if Earth had rings like Saturn?
Create a clearly hypothetical 5-second cinematic explainer shot.
Include a large readable question title and a safe final crop
for a vertical social video.
~~~

## Inspect before publishing

Verify resolution and length, cross-check chart data, inspect route accuracy and attribution, avoid unverifiable technical labels on product models, and review whether Higgsfield outputs can be commercially used under its current terms. For batch production, keep input specifications and finished MP4s together so an agent can regenerate a scene after a correction.

**Original examples and 100 prompts:** [6 Claude skills to animate anything — Google Docs](https://docs.google.com/document/d/112jXcmKrUYgrLdfMihCD9QOpkEL23LnfUN41kcGu6CI/edit?usp=sharing). This catalog workflow is an independent adaptation rather than a mirror of that document.
