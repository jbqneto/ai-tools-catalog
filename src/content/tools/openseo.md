---
name: "OpenSEO"
summary: "An open-source SEO research and monitoring platform covering keywords, rankings, backlinks, site audits and AI search visibility, with MCP and agent skills."
category: "Web & Monitoring"
resourceType: "Application"
aiInvolvement: "Optional AI"
url: "https://openseo.so/"
repository: "https://github.com/every-app/open-seo"
aliases: ["every-app/open-seo", "Open SEO by Every App"]
tags: ["SEO", "Keyword research", "Rank tracking", "Backlinks", "MCP", "Agent Skills", "Self-hosted"]
useCases: ["Research keywords and rankings for content sites", "Track SEO performance and competitors through sourced data", "Connect SEO research workflows to compatible AI agents through MCP and skills"]
capabilities: ["Keyword research, rank tracking, site auditing, competitor and backlink insights", "AI visibility and monitoring workflows", "Official MCP and Agent Skills integrations for AI coding assistants", "Hosted service and self-hosting through Docker, Cloudflare or EveryApp"]
requirements: ["A DataForSEO API key or compatible paid data source for most underlying SEO queries", "A hosted account or a configured Docker, Cloudflare or EveryApp deployment", "Proper authentication and access boundaries when exposing the MCP interface"]
limitations: ["An MIT-licensed application does not make live SEO data free: DataForSEO and hosting charges may apply", "The hosted service and self-hosted deployment have different pricing and infrastructure responsibilities", "SEO scores, keyword volumes and AI-visibility results depend on third-party data freshness and coverage", "AI agent and MCP access can reveal business analytics and service credentials if misconfigured"]
verification: "confirmed"
---

## Overview

[OpenSEO](https://openseo.so/) is an open-source SEO platform maintained in [every-app/open-seo](https://github.com/every-app/open-seo). It combines keyword research, rank tracking, backlinks, competitive analysis, site audits, and optional AI search visibility tools. The repository documents official MCP and agent-skill integrations, as well as a web interface.

## Operational notes

The project's official README makes clear that **paid DataForSEO usage is required for many core datasets**. The project can run through Docker or Cloudflare in a self-managed deployment and can use EveryApp infrastructure. Do not equate free source code with free searches or unrestricted query quotas. The code is MIT-licensed; external provider terms are separate.
