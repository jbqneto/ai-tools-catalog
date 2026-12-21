---
name: "MapAnything"
summary: "Open-source 3D reconstruction framework that predicts metric scene geometry, depth and camera poses from images and optional calibration, depth or pose inputs."
category: "3D & Interactive"
resourceType: "Library / Framework"
aiInvolvement: "Core AI"
url: "https://github.com/facebookresearch/map-anything"
repository: "https://github.com/facebookresearch/map-anything"
aliases: ["facebookresearch/map-anything", "Meta MapAnything", "Map Anything 3D"]
tags: ["3D reconstruction", "Computer vision", "Depth estimation", "Multi-view geometry", "Python", "PyTorch", "Structure from Motion", "COLMAP"]
useCases: ["Reconstruct metric 3D scenes from one or more photographs and optional camera calibration", "Estimate depth and camera poses to support computer-vision and robotics pipelines", "Export reconstructions to COLMAP or GLB workflows for visualization and downstream 3D processing"]
capabilities: ["Feed-forward transformer model for more than a dozen reconstruction tasks, including structure from motion, multiview stereo, monocular depth and depth completion", "Unified interface for MapAnything and supported external model families including VGGT and DUSt3R", "Python training, evaluation, profiling and inference pipelines", "Image and multimodal inference with optional COLMAP, Rerun and Gaussian Splatting integrations"]
requirements: ["A Python environment, with Python 3.12 used by the official conda setup, plus PyTorch dependencies", "Compatible pretrained checkpoint downloaded from Hugging Face or available in cache", "Adequate CPU/GPU memory and compute for the image sizes and number of views; NVIDIA CUDA is recommended for substantial workloads", "Separate licenses for model weights and optional external reconstruction models must be checked before commercial use"]
limitations: ["The code is Apache-2.0, but the default facebook/map-anything pretrained checkpoint is licensed CC-BY-NC 4.0, which restricts commercial usage", "For licensed commercial-oriented evaluation the project documents the separately released facebook/map-anything-apache checkpoint under Apache-2.0", "Depth and 3D geometry are estimated from visual data and may contain errors, gaps, unreliable surfaces or imprecise scale", "This is a research-oriented reconstruction framework rather than an automatic game-ready textured and rigged character generator", "Real-world performance, memory consumption and required dependencies vary with the selected model and input data"]
verification: "confirmed"
---

## Overview

[MapAnything](https://github.com/facebookresearch/map-anything) is a research framework for **metric 3D reconstruction** from images and optional camera, depth or pose inputs. It uses a feed-forward transformer to infer scene geometry, camera parameters and depth; the repository also supplies training and benchmarking workflows and a unified interface to several other reconstruction models.

## Licensing is model-specific

The **source code is Apache-2.0**. Crucially, the commonly shown `facebook/map-anything` model checkpoint has a **CC-BY-NC 4.0** license (non-commercial), whereas [`facebook/map-anything-apache`](https://huggingface.co/facebook/map-anything-apache) is a distinct **Apache-2.0** checkpoint documented for use under that license. Do not equate the repository license with every checkpoint or third-party model.

## Installation and application

The [official README](https://github.com/facebookresearch/map-anything#quick-start) provides a Python 3.12 conda installation, `pip install -e .`, an image-only inference example and optional Gradio demos. Results can be exported to COLMAP formats and used as a foundation for downstream 3D tools, but **not** as a guaranteed production-ready textured game mesh.

**Related techniques:** structure from motion, multi-view stereo, depth estimation, COLMAP and Gaussian Splatting.
