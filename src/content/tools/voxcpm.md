---
name: "VoxCPM"
summary: "A multilingual speech synthesis model family with controllable voice cloning, voice design and streaming inference interfaces."
category: "Media & Creative"
resourceType: "Library / Framework"
aiInvolvement: "Core AI"
url: "https://github.com/OpenBMB/VoxCPM"
repository: "https://github.com/OpenBMB/VoxCPM"
aliases: ["VoxCPM2","VoxCPM1.5"]
tags: ["TTS","Voice cloning","Speech synthesis","PyTorch","Audio"]
useCases: ["Generate authorized narration and synthetic voices","Evaluate local speech inference for media production"]
capabilities: ["VoxCPM2 provides 30-language synthesis and 48 kHz output","Reference-based cloning and text-guided voice design","Python and CLI inference with documented serving integrations"]
requirements: ["Model weights and compatible Python/PyTorch environment","Documented standard setup requires CUDA; consult alternative runtime documentation for other hardware"]
limitations: ["Performance depends on hardware and model version; CPU-only production throughput is not established","Clone voices only with appropriate permission and avoid deceptive impersonation","Assess model output, pronunciation and licensing before production use"]
verification: "confirmed"
---

The [upstream README](https://github.com/OpenBMB/VoxCPM) describes VoxCPM2 as a two-billion-parameter model and lists code and weights under Apache-2.0. The standard installation documents Python 3.10–3.12, PyTorch 2.5 or later and CUDA 12 or later. Alternate runtimes are documented separately; benchmark the target hardware.
