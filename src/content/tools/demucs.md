---
name: "Demucs"
summary: "A neural audio-source-separation toolkit for splitting music into vocals, drums, bass and accompaniment, with pretrained models and CLI inference."
category: "Media & Creative"
resourceType: "CLI / Developer Tool"
aiInvolvement: "Core AI"
url: "https://github.com/adefossez/demucs"
repository: "https://github.com/adefossez/demucs"
aliases: ["adefossez/demucs", "facebookresearch/demucs", "Demucs Music Source Separation"]
tags: ["Audio separation", "Music stems", "Vocals", "Source separation", "PyTorch", "Audio processing"]
useCases: ["Separate a vocal track from musical accompaniment when preparing an edit", "Extract music stems for authorized sound design and remix workflows", "Test speech/music isolation as a preprocessing step before transcription"]
capabilities: ["Pretrained models for vocal, bass, drum and accompaniment separation", "Hybrid Transformer Demucs v4 architectures and a CLI workflow", "Optional two-stem separation of vocals versus backing audio"]
requirements: ["A compatible Python and PyTorch environment plus pretrained model weights", "Audio decoding/encoding dependencies and sufficient CPU/GPU compute and memory", "Review of current model documentation and source-media rights"]
limitations: ["Designed primarily for music source separation; not guaranteed to remove traffic noise, reverberation or all voice background interference", "Separated audio can contain musical bleed and distortion artifacts", "Audio source-separation quality and processing time vary with content and model", "Upstream maintainer notes limited active feature development; licensing of separately downloaded datasets and audio remains distinct"]
verification: "confirmed"
---

## Overview

[Demucs](https://github.com/adefossez/demucs) is a neural music-source separator. It uses pretrained models to produce vocal and instrumental stems, with Hybrid Transformer Demucs v4 among the supported architectures. The maintainer describes this repository as the official maintained codebase after leaving Meta; the old `facebookresearch/demucs` address is retained only as a historical alias.

## Expectations and rights

Demucs can help isolate a spoken or sung voice when mixed with music, but its target task is **source separation**, not general-purpose speech denoising. Measure residual noise, phase artifacts and voice intelligibility before using output in production. The project source is MIT licensed, which does not grant rights to remix or redistribute copyrighted input recordings.
