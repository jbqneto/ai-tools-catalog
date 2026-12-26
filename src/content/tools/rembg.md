---
name: "rembg"
summary: "A local Python background-removal tool using pretrained image segmentation models, accessible as a command-line utility, Python library, API server or container."
category: "Media & Creative"
resourceType: "CLI / Developer Tool"
aiInvolvement: "Core AI"
url: "https://github.com/danielgatis/rembg"
repository: "https://github.com/danielgatis/rembg"
aliases: ["danielgatis/rembg", "RemBG background remover"]
tags: ["Background removal", "Image segmentation", "Python", "ONNX Runtime", "Image processing", "Local AI"]
useCases: ["Remove the background from images for compositing and thumbnails", "Batch-process image assets for video and game production", "Build a background-removal microservice or local pipeline stage"]
capabilities: ["Single-image and batch background removal with selectable pretrained segmentation models", "CLI, Python library, HTTP server and Docker integration modes", "ONNX Runtime execution with documented CPU and hardware-accelerated options"]
requirements: ["Compatible Python environment; upstream currently documents Python 3.12 to below 3.15", "Downloaded pretrained segmentation models and sufficient RAM/compute", "ONNX Runtime backend and matched optional CUDA/ROCm dependencies for GPU support"]
limitations: ["Primarily removes image backgrounds, not a complete video rotoscoping or tracking suite", "Hair, translucent objects and complex backgrounds may need mask cleanup", "First use may download model weights; each model has its own licensing or terms", "GPU runtime packages and driver versions must match the local hardware"]
verification: "confirmed"
---

## Overview

[rembg](https://github.com/danielgatis/rembg) is a Python image-background-removal tool. It can run as a local CLI, library, server or container and offers different segmentation models. Its source code is MIT-licensed.

## Operational considerations

Review the current [installation guide](https://github.com/danielgatis/rembg#installation) before selecting CPU, NVIDIA CUDA or AMD ROCm backends. Output masks can be imperfect, particularly with complex foreground/background boundaries. For consistent animated results, add frame-by-frame inspection and temporal smoothing rather than assuming one-click video matting.
