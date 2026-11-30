---
name: "Godot MCP (Coding-Solo)"
summary: "An MCP server that lets coding agents control local Godot projects, run and debug games, and perform documented scene and node operations."
category: "3D & Interactive"
resourceType: "MCP Server"
aiInvolvement: "AI ecosystem"
url: "https://github.com/Coding-Solo/godot-mcp"
repository: "https://github.com/Coding-Solo/godot-mcp"
aliases: ["Coding-Solo/godot-mcp", "Godot Model Context Protocol"]
tags: ["Godot", "MCP", "Game development", "GDScript", "Debugging", "Agent tools"]
useCases: ["Run and inspect a Godot project from a compatible coding agent", "Create or modify scenes and nodes as part of a supervised game-development workflow", "Capture debug output and investigate runtime errors before proposing changes"]
capabilities: ["Launch the Godot editor and execute project runs in debug mode", "Capture execution output and stop supported project processes", "List projects, create scenes and nodes, and inspect the installed Godot version"]
requirements: ["A local Godot Engine installation and an accessible project directory", "Node.js 18 or later and npm", "An MCP-compatible client configured to run the server"]
limitations: ["This is a third-party bridge, not a replacement for the Godot editor or an autonomous bug-fixing guarantee", "The MCP client can cause local project changes and run code; review access scope and back up projects", "Some operations depend on the installed Godot version; certain UID commands require Godot 4.4 or later", "The Godot engine and any external AI model have independent licensing and operating requirements"]
verification: "confirmed"
---

## Overview

[Godot MCP](https://github.com/Coding-Solo/godot-mcp) exposes supported operations of a local Godot editor through Model Context Protocol. Its Node.js server can open the editor, run a project, capture debug output, and handle documented scene and node modifications through Godot commands and bundled GDScript.

## Setup and limitations

The upstream quick start documents running the published package with a compatible MCP client. Install Godot separately and set the executable path when automatic detection fails. Its ability to report errors is not proof that an agent will always diagnose or fix them.

The repository declares an MIT license. The screenshot's claims about the Godot engine being free are distinct from the MCP server's actual capabilities.
