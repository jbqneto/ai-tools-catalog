---
name: "OpenWhispr"
summary: "A cross-platform voice dictation and meeting transcription application with local speech models, optional cloud AI providers, notes and integrations."
category: "Media & Creative"
resourceType: "Application"
aiInvolvement: "Core AI"
url: "https://github.com/OpenWhispr/openwhispr"
repository: "https://github.com/OpenWhispr/openwhispr"
aliases: ["OpenWhispr/openwhispr", "OpenWhispr voice dictation"]
tags: ["Voice dictation", "Speech recognition", "Transcription", "Meetings", "Whisper", "Offline AI", "MCP"]
useCases: ["Dictate text into desktop applications using a global hotkey", "Transcribe audio, video files and supported meetings", "Work with local voice recognition models or optional API-connected AI services"]
capabilities: ["Desktop builds for macOS, Windows and Linux with local and cloud speech recognition", "Optional meeting transcription, speaker labels, notes and search", "Multiple model backends, translation and optional AI assistance", "Documented cloud features and programmatic APIs/MCP on supported plans"]
requirements: ["An operating-system-compatible desktop binary and sufficient hardware for the selected local model", "Audio and microphone permissions; speaker identification may require supported audio routing", "An account or provider API key for cloud features, which may have limits or costs"]
limitations: ["Local models are not equally accurate or fast on all hardware or languages", "Cloud transcription and collaboration may transmit audio, notes and other sensitive information to third-party services", "Cloud offerings, quotas and MCP availability depend on current provider plan", "Not the same project as VoiceStudio, which is listed separately for a broader voice production workflow"]
verification: "confirmed"
---

## Overview

[OpenWhispr](https://github.com/OpenWhispr/openwhispr) is a desktop application for voice dictation, transcription and AI-assisted notes. The project supports on-device models, including Whisper and Parakeet variants, along with optional external AI services. It documents meeting transcription, speaker-related features, import of audio/video files, and cloud-based collaboration options.

## Licensing and privacy

OpenWhispr code is MIT-licensed. Local transcription can keep audio on the device, but selecting a cloud backend, remote AI provider, or synchronization service changes the privacy model. Confirm the active backend and plan before transcribing confidential recordings.
