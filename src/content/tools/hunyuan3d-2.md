---
name: "Hunyuan3D-2"
summary: "Tencent's image-conditioned 3D asset generation system, combining diffusion-based mesh creation and separate texture synthesis in a self-hostable research pipeline."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "Core AI"
url: "https://github.com/Tencent-Hunyuan/Hunyuan3D-2"
repository: "https://github.com/Tencent-Hunyuan/Hunyuan3D-2"
aliases: ["Hunyuan3D", "Hunyuan3D 2.0", "Tencent Hunyuan 3D 2", "Tencent-Hunyuan/Hunyuan3D-2"]
tags: ["3D generation", "Image to 3D", "Diffusion models", "3D assets", "Texturing", "Blender", "PyTorch", "GPU"]
useCases: ["Generate initial geometry for a 3D prop or character from a reference image where licensing permits", "Generate texture maps for mesh assets using a separate synthesis stage", "Prototype image-to-mesh pipelines or compare generation quality across model variants"]
capabilities: ["Two-stage Hunyuan3D-DiT shape generation and Hunyuan3D-Paint texture synthesis", "Pretrained checkpoints, example Python inference and Gradio web application", "Variants such as mini, turbo and multi-view pipelines", "Published Blender integration and community wrappers for extending workflows"]
requirements: ["Read and accept the current Tencent Hunyuan 3D 2.0 Community License Agreement and confirm that the intended territory and use are permitted", "Python/PyTorch environment, model weights, compatible GPU drivers and adequate video memory", "The official README cites around 6 GB VRAM for shape generation and 16 GB for shape plus texture in its baseline example; particular variants may require more", "Additional mesh cleanup, retopology and rigging before incorporating generated assets into games"]
limitations: ["The license file expressly excludes the European Union, the United Kingdom and South Korea from the territory covered by its grant; users in Portugal/EU must not assume rights to deploy or use these licensed works there", "It uses a Tencent community license, not a standard OSI-approved open-source license, and imposes separate conditions and scale thresholds", "The public repository describes the 2.0 generation family; newer Hunyuan3D series exist separately and should be evaluated independently", "Created meshes may need topology repair, polygon reduction, texturing fixes and a rigging pipeline before they are game-ready", "The terms for individual pretrained checkpoints, hosted services and assets may differ; consult the applicable licenses", "Model and texture generation can demand substantial dedicated GPU resources"]
verification: "confirmed"
---

## Overview

[Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) is Tencent's **image-to-3D generation pipeline**, with a first stage for generating mesh geometry and a second stage for texture synthesis. The repository includes Python inference examples, Gradio setup, supported model variants and a Blender addon.

## Critical licensing restriction for Europe

**This is source-available software, not unrestricted open source.** The [official license](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/LICENSE) states that its grant **does not apply within the European Union, United Kingdom and South Korea**, expressly excluding those territories. This has direct implications for local or commercial use in Portugal and other EU member states. Do not deploy or integrate these works in an excluded territory without establishing independent authorization or legal grounds. The license also includes additional distribution and large-user-base conditions.

## Hardware and practical limits

The [official README](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) cites approximately **6 GB VRAM** for basic shape generation and **16 GB VRAM** for combined shape and texture generation, although variants and examples may demand more. Outputs usually need mesh cleanup and may need a separate rigging solution such as [UniRig](https://github.com/VAST-AI-Research/UniRig) to be animated.

The project has newer related releases, including separate `Hunyuan3D-2.1` and `2.5` references. This catalog entry represents the specific `Hunyuan3D-2` project, not the entire Tencent product family.
