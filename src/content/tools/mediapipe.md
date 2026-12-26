---
name: "MediaPipe"
summary: "Google's cross-platform on-device machine-learning toolkit for vision, audio, text and other perception tasks in mobile, browser and desktop applications."
category: "Developer Tools"
resourceType: "Library / Framework"
aiInvolvement: "Core AI"
url: "https://github.com/google-ai-edge/mediapipe"
repository: "https://github.com/google-ai-edge/mediapipe"
aliases: ["Google MediaPipe", "google-ai-edge/mediapipe", "MediaPipe Tasks"]
tags: ["Computer vision", "Pose tracking", "Hand landmarks", "Face tracking", "On-device ML", "Media processing", "Python", "Web"]
useCases: ["Track hands, faces or body landmarks in supported video and camera applications", "Process visual or audio inputs locally through selected prebuilt models", "Build interactive interfaces and game experiences driven by on-device perception"]
capabilities: ["MediaPipe Tasks APIs and prebuilt model integrations for vision, audio and text", "Cross-platform solutions for Android, iOS, web and Python", "Low-level graph and calculator framework for custom ML pipelines"]
requirements: ["A supported device, operating system and compatible language SDK from the official setup guides", "Appropriate task/model files, hardware acceleration and camera/microphone permissions where needed", "Model licensing and task-specific runtime dependencies validated before deployment"]
limitations: ["A general-purpose ML toolkit, not a finished video editing or automated scene generation app", "Model capabilities, speed and accuracy vary with each task and device", "Video landmark detection is not a substitute for independently validating identity, intent or safety-critical decisions", "Camera/audio recordings and derived landmarks require appropriate privacy safeguards"]
verification: "confirmed"
---

## Overview

[MediaPipe](https://github.com/google-ai-edge/mediapipe) is an on-device machine-learning toolkit from Google AI Edge. Its MediaPipe Tasks and Solutions offer reusable APIs for detecting and tracking objects, faces, hands, poses and other supported signals, with implementations for web, Android, iOS and Python.

## Practical limits

The repository is Apache-2.0 licensed. Pretrained model assets may have their own use terms. MediaPipe may supply computer-vision components for a code-driven production pipeline, but it does **not** by itself watch a whole video and return professionally edited scenes. Consult the [official task guides](https://developers.google.com/edge/mediapipe/solutions/) for current platform support.
