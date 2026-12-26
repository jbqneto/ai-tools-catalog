---
name: "Auto-Editor"
summary: "An automatic video/audio editing CLI that detects silence, motion or other signals to trim inactive segments and export timelines to popular editors."
category: "Media & Creative"
resourceType: "CLI / Developer Tool"
aiInvolvement: "No AI required"
url: "https://auto-editor.com/"
repository: "https://github.com/WyattBlue/auto-editor"
aliases: ["WyattBlue/auto-editor", "auto-editor CLI", "Auto Editor"]
tags: ["Video editing", "Silence removal", "CLI", "FFmpeg", "Motion detection", "Editing automation"]
useCases: ["Automatically remove long pauses from narrated videos and tutorials", "Perform repeatable first-pass video trims based on audio or movement thresholds", "Export cut decisions into compatible nonlinear video editors"]
capabilities: ["Automatic detection of inactive audio or low-motion segments with configurable thresholds", "Controls for margins, labels, cut/keep actions and pacing", "Export to formats compatible with Premiere Pro, DaVinci Resolve, Final Cut Pro, Shotcut and other documented editors"]
requirements: ["An installed compatible auto-editor CLI and multimedia input files", "Appropriate media codecs and runtime dependencies for the chosen installation", "Manual threshold tuning and a final editorial review of cut timings"]
limitations: ["Signal-based cuts do not understand story structure, humor or narrative quality", "May remove intentional pauses or quiet scenes; check every output before publishing", "The source repository uses the Unlicense/public domain, but some online/app assets use a separate proprietary license", "Third-party editing projects may need version-specific timeline adjustments"]
verification: "confirmed"
---

## Overview

[Auto-Editor](https://github.com/WyattBlue/auto-editor) automates the first pass of media editing. By default it analyzes audio activity; it also documents motion-based rules and composable conditions to decide which stretches to cut, keep or change. The CLI can export video or project timelines to other editing applications.

## Limitations and licensing

This is **not inherently a generative AI editor** and it cannot reliably identify the best narrative cuts. The core repository is released under the Unlicense/public domain, while the separate hosted app may contain proprietary assets. See the [official documentation](https://auto-editor.com/docs) for version-specific CLI syntax.
