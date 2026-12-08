---
name: "Cap Screen Recorder"
summary: "An open-source Loom alternative for recording, editing and sharing screen videos, with desktop capture, self-hosted sharing and optional cloud workflows."
category: "Media & Creative"
resourceType: "Application"
aiInvolvement: "Optional AI"
url: "https://cap.so/"
repository: "https://github.com/CapSoftware/Cap"
aliases: ["Cap", "Cap.so", "CapSoftware/Cap"]
tags: ["Screen recording", "Video editing", "Loom alternative", "Self-hosted", "Screen capture", "Async collaboration"]
useCases: ["Record tutorials, bug reports and product demonstrations", "Create annotated screen walkthroughs and export video locally", "Share team recordings with managed or self-hosted storage"]
capabilities: ["Instant recording and sharing with optional live uploads", "Studio recording, trimming, zooming, backgrounds and caption workflows", "Desktop support for macOS, Windows and Linux", "Optional self-hosting and S3-compatible media storage"]
requirements: ["The compatible desktop app and system screen, microphone and camera permissions", "Storage and an appropriate export configuration", "For self-hosting: server configuration including application services, authentication and storage"]
limitations: ["Sharing links, cloud storage, transcription and team features may incur service charges", "Capturing a screen can expose secrets and personal information; inspect clips before publishing", "Full self-hosting adds operational complexity, TLS and storage management", "Main application code is AGPL-3.0 with separately MIT-licensed capture-related crates and third-party components"]
verification: "confirmed"
---

## Overview

[Cap](https://cap.so/) is an open-source screen recorder and sharing application. The [official repository](https://github.com/CapSoftware/Cap) describes **Instant Mode** for quick recordings and sharing, **Studio Mode** for locally recorded, edited video, and self-hosting options with storage providers such as S3-compatible object stores.

## Licensing and privacy

The repository's main license states **AGPL-3.0** for most code, while `cap-camera*` and `scap-*` crates are MIT-licensed. Cloud sharing, captions, export options and pricing vary by product tier. Local recording does not imply a shared recording stays local after uploading it.
