---
name: "whisper.cpp"
summary: "A high-performance C/C++ implementation of Whisper speech-to-text inference for offline transcription on desktops, mobile devices, Raspberry Pi and servers."
category: "Media & Creative"
resourceType: "Library / Framework"
aiInvolvement: "Core AI"
url: "https://github.com/ggml-org/whisper.cpp"
repository: "https://github.com/ggml-org/whisper.cpp"
aliases: ["ggerganov/whisper.cpp", "ggml-org/whisper.cpp", "Whisper CPP"]
tags: ["Speech recognition", "Transcription", "C++", "Local AI", "Whisper", "Raspberry Pi", "Subtitles"]
useCases: ["Generate speech transcripts locally as an input to subtitle and edit pipelines", "Integrate automatic speech recognition into cross-platform C++ applications", "Build offline speech processing services on capable CPU or GPU hardware"]
capabilities: ["C/C++ Whisper inference with quantization and multiple CPU/GPU acceleration backends", "Command-line example plus a C-style API for embedding speech recognition", "Support for macOS, Windows, Linux, Raspberry Pi, mobile and other documented targets"]
requirements: ["A compatible C/C++ toolchain or a matching prebuilt release and adequate RAM/compute", "A separately downloaded compatible Whisper speech-recognition model", "Audio input in a supported format or a preprocessing/decoding step as appropriate"]
limitations: ["Whisper.cpp is for speech-to-text, not text-to-speech or audio-source separation", "Performance and recognition accuracy vary with model size, language and hardware", "Model downloads, acceleration and media preprocessing may have their own dependencies and licenses", "Different implementation from the existing faster-whisper/CTranslate2 catalog entry"]
verification: "confirmed"
---

## Overview

[whisper.cpp](https://github.com/ggml-org/whisper.cpp) provides a portable, high-performance C/C++ implementation of Whisper speech recognition, with CPU-only and accelerated inference. It exposes command-line and library integration options suited to local transcription and subtitle preparation. The project moved from its former `ggerganov/whisper.cpp` path to the canonical `ggml-org/whisper.cpp`.

## Distinction and caveats

This is distinct from the existing [faster-whisper](https://github.com/SYSTRAN/faster-whisper) project, a Python-oriented implementation based on CTranslate2. Neither tool separates a speaker's voice from music; that is a different use case supported by tools such as Demucs. The upstream repository uses the MIT license, while downloaded models and other media dependencies should be reviewed separately.
