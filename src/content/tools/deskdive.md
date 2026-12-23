---
name: "DeskDive"
summary: "Lightweight Rust desktop-control runtime for AI agents, with screen observation, mouse and keyboard actions, MCP integration and local approval gates."
category: "Agents & Automation"
resourceType: "CLI / Developer Tool"
aiInvolvement: "AI ecosystem"
url: "https://github.com/lymvista/DeskDive"
repository: "https://github.com/lymvista/DeskDive"
aliases: ["lymvista/DeskDive", "Desk Dive"]
tags: ["Desktop Automation", "Rust", "MCP", "Computer Use", "AI Agents", "Linux", "Windows", "macOS"]
useCases: ["Allow coding agents to observe and operate desktop applications", "Automate visual browser and desktop tasks with explicit local safety gates", "Connect existing AI coding tools to a lightweight local desktop-control process"]
capabilities: ["Low-latency screen capture and pointer or keyboard control", "MCP and agent-skill integrations for common coding agents", "Local confirmation for risky actions that remote MCP clients cannot bypass", "Physical mouse or keyboard activity immediately pauses agent execution", "Native Rust runtime without an Electron shell"]
requirements: ["Supported Linux, macOS or Windows environment and appropriate desktop or screen-recording permissions", "Agent and model provider configuration appropriate for the intended automation", "Installation from official GitHub releases or Rust source, with SHA256 checks for downloaded binaries"]
limitations: ["Desktop automation can affect real files and applications; require supervision and explicit authorization for sensitive operations", "Screen contents may be sent to a configured model provider depending on the workflow", "Platform permissions and capture backends vary across operating systems", "Latency and small binary size are project-reported and may vary by platform", "It is not a full AI model and needs an external agent/model to interpret and act"]
verification: "confirmed"
---

## Overview

[DeskDive](https://github.com/lymvista/DeskDive) is a lightweight **desktop computer-use runtime** written in Rust. It enables AI coding agents to observe screens and control mouse and keyboard actions through supported integrations, including MCP. Its README documents Windows, Linux and macOS support.

## Safety and integration

The project emphasizes **local-only confirmation for risky actions** and immediate pause when the user takes over mouse or keyboard control. Model-provider data handling and OS permissions still need review before use on sensitive screens.

Install from [official releases](https://github.com/lymvista/DeskDive/releases) or follow the project's installation instructions. Its agent skill is documented at `skills/deskdive/SKILL.md`. The README identifies dual MIT/Apache-2.0 licensing.
