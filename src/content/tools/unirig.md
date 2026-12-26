---
name: "UniRig"
summary: "Open-source machine-learning framework for automatically creating skeletal hierarchies and skinning weights for animating diverse 3D meshes."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "Core AI"
url: "https://github.com/VAST-AI-Research/UniRig"
repository: "https://github.com/VAST-AI-Research/UniRig"
aliases: ["VAST-AI-Research/UniRig", "UniRig Automatic Rigging", "One Model to Rig Them All"]
tags: ["3D rigging", "Automatic rigging", "Skeletons", "Skinning", "3D animation", "Character animation", "PyTorch", "Blender"]
useCases: ["Generate a candidate skeleton hierarchy for a human, animal or other supported 3D mesh", "Infer skinning weights and prepare a mesh for keyframed 3D animation", "Add a separate rigging stage to a mesh generation and game-asset pipeline"]
capabilities: ["Autoregressive transformer predicts skeleton topology with Skeleton Tree Tokenization", "Bone-point cross attention estimates mesh skinning weights and attributes", "Inference code, training implementation and published checkpoints with documented mesh input workflows", "Examples of rigged animals and characters and optional Blender/VRM interoperability"]
requirements: ["Python 3.11 and PyTorch (official installation tested with 2.3.1 or later)", "GPU-capable environment and matching compiled CUDA or PyTorch packages such as spconv and torch_scatter", "Pretrained checkpoints, appropriate mesh geometry and supported file conversions", "Inspection and adjustment of predicted skeleton, vertex weighting, deformation and animation compatibility"]
limitations: ["Automatic rigging can yield poor bone placement or deformations on unusual anatomy, low-quality topology or unsupported objects", "The README reports skeleton and skinning inference available but says some complete paper-reproduction checkpoints and bone-attribute features remain pending", "The upstream project highlights its successor SkinTokens, which uses a different joint-generation approach; evaluate current options before starting a new pipeline", "This project does not create 3D geometry, texture meshes or generate animation clips by itself", "Requires relatively involved Python/CUDA dependency setup and should not be assumed to run efficiently on CPU-only hardware", "Code is MIT licensed; check licenses of downloaded datasets, 3D assets and third-party Blender addons separately"]
verification: "confirmed"
---

## Overview

[UniRig](https://github.com/VAST-AI-Research/UniRig) is a machine-learning approach to **automated skeletal rigging**. Given a 3D mesh, it predicts a bone hierarchy and estimates skinning weights so that the object can be animated using traditional animation techniques. The framework is associated with Tsinghua University and Tripo/VAST AI Research and was presented at SIGGRAPH 2025.

## Release status and requirements

The project [README](https://github.com/VAST-AI-Research/UniRig#current-release-status--roadmap) documents released skeleton and skinning prediction code and checkpoints. Some bone-attribute features and full research-reproduction checkpoints remain on its roadmap. It uses Python 3.11, PyTorch, compatible CUDA packages and GPU resources. Review predicted bone placements and deformations rather than assuming an automatically rigged model is production-ready.

## Licensing and newer work

The code is released under the **MIT license**, and the [Hugging Face model page](https://huggingface.co/VAST-AI/UniRig) also identifies an MIT license. Downloaded datasets or meshes may carry independent terms.

The official repository points to **[SkinTokens](https://github.com/VAST-AI-Research/SkinTokens)** as a newer successor. UniRig is still a distinct, useful baseline and should not be confused with image-to-3D geometry generators such as Hunyuan3D-2.
