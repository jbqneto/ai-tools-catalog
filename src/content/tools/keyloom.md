---
name: "Keyloom"
summary: "A Remotion-based browser video studio and reusable scene registry with a timeline, editable properties, transitions, project JSON and MP4 export."
category: "Media & Creative"
resourceType: "Application"
aiInvolvement: "Optional AI"
url: "https://keyloom.app"
repository: "https://github.com/theexperiencecompany/keyloom"
tags: ["Remotion","Motion graphics","Video editor","Timeline","React","MCP","Self-hosted"]
useCases: ["Build product reels and explainer videos using animated scenes","Assemble styled video timelines visually","Reuse typed scene components in React video projects"]
capabilities: ["Browser timeline with configurable clips, transitions and layered effects","Reusable animated charts, typography, device frames and interface scenes","Project import and export as JSON, plus MP4 export","Optional AI-assisted composition and a local MCP server"]
requirements: ["Bun and Next.js development tooling for self-hosting","Remotion for source scene reuse","Service credentials for optional transcription, database-backed forks or cloud rendering as documented"]
limitations: ["AI and cloud-export features may require provider credentials and incur costs","Brand-specific mockups may require trademark and asset review","Export performance depends on composition complexity and compute"]
verification: "confirmed"
---

## Overview

Keyloom is an MIT-licensed Next.js and Remotion project combining a visual editor with reusable source scenes. The registry uses typed properties, allowing scenes to be assembled by a human editor or an AI coding agent. A local MCP server is also documented in the repository.

See the [official documentation](https://www.keyloom.app/docs) and the [source repository](https://github.com/theexperiencecompany/keyloom) for self-hosting and capability-specific configuration. The basic editor is distinct from optional AI-assisted features and cloud rendering, which have their own dependencies and service requirements.
