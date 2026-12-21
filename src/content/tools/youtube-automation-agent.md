---
name: "YouTube Automation Agent"
summary: "Self-hosted AI video production studio for researching YouTube ideas, scripting, narration, visuals, editing, Shorts, review, publishing and channel analytics."
category: "Media & Creative"
resourceType: "Application"
aiInvolvement: "Core AI"
url: "https://github.com/darkzOGx/youtube-automation-agent"
repository: "https://github.com/darkzOGx/youtube-automation-agent"
aliases: ["darkzOGx/youtube-automation-agent", "YouTube Automation Agent", "YouTube AI Channel Agent"]
tags: ["YouTube", "AI agents", "Video production", "Self-hosted", "Node.js", "MCP", "Docker", "FFmpeg", "Shorts", "Analytics", "YouTube API"]
useCases: ["Produce narrated YouTube videos from a topic, public article or GitHub repository", "Review scenes, sources, captions, thumbnails and metadata before approving uploads", "Generate short vertical clips or localized versions and analyze channel performance", "Automate planning and scheduling for one or more channels while retaining human approval"]
capabilities: ["Web dashboard for channel setup, content planning, video pipeline, scene review, evidence, approval and scheduling", "Configurable providers for text, narration, imagery and selected AI video clips; also supports local Ollama and Kokoro/Piper workflows", "Chromium and FFmpeg-based local rendering, captions, thumbnails and export of MP4 and 9:16 Shorts", "YouTube OAuth integration for approved publishing, analytics, scheduled jobs and reviewable comment workflows", "Node.js CLI, HTTP API, stdio MCP server and Docker deployment options", "Channel-specific strategy, approval rules, saved production checkpoints and a dashboard for performance analysis"]
requirements: ["Node.js 20+ and npm for the source checkout, or the documented container deployment", "Chromium and FFmpeg for full rendering; the optional ffmpeg-static dependency may provide FFmpeg", "Configured model/narration providers or locally hosted alternatives, with the corresponding models, API credentials and hardware", "Google Cloud OAuth client plus YouTube Data API v3 and YouTube Analytics API when connecting or publishing to a channel", "Human review of facts, media licenses, publishing metadata, synthetic-media disclosure and final video output"]
limitations: ["The source is MIT licensed, but third-party AI APIs, generated media, cloud hosting and stock services may incur fees or have separate licenses", "Demo mode runs with temporary sample data, no API keys and publishing disabled; it is not evidence that real provider integrations are working", "Production-quality footage, narration, captions and factual claims depend on the configured services and require editorial verification", "Manual approval is enabled by default; deployment should retain explicit publishing and comment approvals and restrict OAuth/API secrets", "YouTube Data/Analytics API quotas, scopes, account restrictions and policy compliance can limit automation", "MCP/CLI capabilities and provider model IDs may change; verify the current README and provider guide before deployment", "Different from the previously cataloged youtube-agent-skill, which focuses on preproduction and review rather than end-to-end rendering and publishing"]
verification: "confirmed"
---

## Overview

[YouTube Automation Agent](https://github.com/darkzOGx/youtube-automation-agent) is a self-hosted YouTube channel production and review system. It can turn a topic, public webpage or repository into a narrated video; assemble visuals, audio and captions; propose Shorts and translated versions; then queue videos for **human-approved** publishing. Its dashboard also provides planning, analytics and multi-channel workspaces.

The official repository owner is **`darkzOGx`** (capital letter **O**, not zero). The open-source code is licensed under **MIT**, but hosted AI inference, narration and generated media may be billable.

## Quick start (demo, no API keys)

The upstream README documents:

```bash
git clone https://github.com/darkzOGx/youtube-automation-agent.git
cd youtube-automation-agent
npm ci
npm run demo
```

Open `http://localhost:3456`. The demo uses temporary assets and disables real YouTube publishing. For actual rendering and channel integration, follow the [provider configuration](https://github.com/darkzOGx/youtube-automation-agent/blob/master/docs/providers.md) and [feature guide](https://github.com/darkzOGx/youtube-automation-agent/blob/master/docs/features.md).

## Deployment and integrations

The application documents Node.js 20+, Chromium and FFmpeg for video rendering, Docker deployments, an HTTP API and a stdio [MCP server](https://github.com/darkzOGx/youtube-automation-agent/blob/master/mcp/server.js) suitable for supported coding agents. It can use commercial text, image, audio and video providers, or some local models and TTS engines. Google OAuth with YouTube Data API and Analytics API is required for channel publishing and analytics.

## Editorial and security considerations

A self-hosted deployment is not automatically free to run or safe to publish unattended. **Review every final cut, rights/attribution, factual claim, synthetic-media disclosure and title/thumbnail before approving publication.** Protect Google OAuth tokens and API keys. The project keeps publishing behind human approval by default; do not override this for a production channel without evaluating the risks.

The existing [YouTube Agent Skill](https://github.com/Jakeschincariol/youtube-agent-skill) is a separate collection of scripting and video-planning skills. This entry describes the distinct *end-to-end application*, rather than a duplicate agent skill.
