---
name: "MCP for Unity (CoplayDev)"
summary: "An MCP server and Unity Editor integration enabling compatible AI assistants to manage scenes, GameObjects, assets, scripts, and supported build or test operations."
category: "3D & Interactive"
resourceType: "MCP Server"
aiInvolvement: "AI ecosystem"
url: "https://github.com/CoplayDev/unity-mcp"
repository: "https://github.com/CoplayDev/unity-mcp"
aliases: ["CoplayDev/unity-mcp", "Unity MCP by CoplayDev", "MCP for Unity"]
tags: ["Unity", "MCP", "C#", "Game development", "Agent tools", "Editor automation"]
useCases: ["Let a coding agent inspect and modify a Unity project through documented tools", "Create scenes and GameObjects or update C# scripts under supervision", "Use agent-assisted test runs, profiling and build workflows"]
capabilities: ["Documented MCP tools for scenes, objects, assets and scripts", "Unity Editor integration with configuration for multiple MCP-compatible clients", "Tool groups for testing, UI, animation and additional editor workflows"]
requirements: ["Unity Editor 2021.3 LTS through supported 6.x releases", "Python 3.10 or newer with the uv package/runtime setup", "A supported MCP client and the Unity package installed from the documented source"]
limitations: ["Not an official Unity Technologies product and not the same thing as a free Unity engine license", "Editor actions and generated scripts can modify project files; use source control, backups and scoped permissions", "Tool availability and compatibility vary with package version and editor configuration", "A connected agent still requires human review of compiled behavior and produced assets"]
verification: "confirmed"
---

## Overview

[MCP for Unity](https://github.com/CoplayDev/unity-mcp) bridges AI coding tools to the Unity Editor. It exposes scene editing, object manipulation, asset management, scripting and supported testing/build tasks using MCP. Its maintainers document compatibility with Claude, Codex and other MCP clients.

## Setup and limitations

Install the package into a compatible Unity project, configure the MCP server and connect a supported client. Consult the project's current installation and migration guidance for release-specific requirements. This is a third-party integration; the repository's MIT license does not determine Unity Editor licensing or the AI provider's costs.

Source: https://github.com/CoplayDev/unity-mcp
