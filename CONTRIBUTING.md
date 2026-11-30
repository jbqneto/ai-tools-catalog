# Contributing to AI Tools Catalog

Thank you for helping keep this directory useful.

## Quickest path: suggest a tool

Open a [tool suggestion](https://github.com/jbqneto/ai-tools-catalog/issues/new?template=tool-suggestion.yml). Include the project's official homepage or repository, what it does, and why it belongs in the catalog.

## Check for duplicates first

Before submitting a new entry, search the directory and `src/content/tools/` by **project name, aliases, canonical website, and repository owner/name**. If the project already exists, edit that entry instead of creating another.

Review [Catalog Taxonomy and Duplicate Policy](docs/CATALOG_TAXONOMY.md) for classification definitions, how to handle agent skills versus tools, and how to document uncertain identities. A social-media carousel is a discovery source, **not** proof of repository identity, feature counts, or profitability.

## Add a Markdown entry

1. Fork this repository and create a branch.
2. Create `src/content/tools/tool-slug.md` using lowercase ASCII letters, numbers, and hyphens.
3. Use the frontmatter schema shown below.
4. Keep the body descriptive and fact-based. Explain use cases, limitations, and caveats.
5. Run `npm install && npm run validate:catalog && npm run build` to validate identities, classifications, and the Astro build.
6. Open a Pull Request. A maintainer reviews before merge.

Example:

```md
---
name: "Example Tool"
summary: "An accurate description of what this project does, without unverifiable marketing claims."
category: "Developer Tools"
resourceType: "CLI / Developer Tool"
aiInvolvement: "No AI required"
url: "https://example.org"
repository: "https://github.com/example/example"
aliases: ["Example CLI"]
tags: ["CLI", "Open source"]
useCases: ["Extract records for a local, authorized report"]
capabilities: ["Exports a structured data file"]
requirements: ["Supported Node.js runtime"]
limitations: ["No built-in cloud sync"]
verification: "confirmed"
---

Example Tool provides a useful workflow for developers.

Refer to the official documentation for supported platforms and licensing details.
```

**Agent readability:** Add `useCases`, `capabilities`, `requirements`, and `limitations` when you can support these statements with the project's own documentation. Each is an optional list of concrete strings. Leave it empty if unknown rather than guessing. The static JSON feeds derive directly from these entries. See [Agent access and schema](docs/AGENT_ACCESS.md).

**Required fields:** `resourceType` and `aiInvolvement` must be explicitly present for every project. No default assumptions are accepted.

Accepted resource types:
- Application
- CLI / Developer Tool
- Agent Skill
- MCP Server
- Library / Framework
- Directory / Collection
- Learning Resource
- Project / Demo

Accepted AI involvement:
- Core AI
- Optional AI
- AI ecosystem
- No AI required
- Unverified

Definitions and examples are documented in [the taxonomy guide](docs/CATALOG_TAXONOMY.md). Keep `aliases` as an optional JSON-style list of quoted strings.

Accepted categories:
- Agents & Automation
- Developer Tools
- Data & Documents
- Web & Monitoring
- Media & Creative
- Learning & Research
- Finance
- 3D & Interactive
- Open Source Apps (general self-hosted or open-source utilities; do not label them AI-powered unless documented)

`verification` must be `confirmed` (the official project/repository was identified) or `unverified` (identity or URL needs confirmation). It **does not** mean functionality or security has been audited.

## Submit a prompt or workflow guide

Use the [prompt suggestion form](https://github.com/jbqneto/ai-tools-catalog/issues/new?template=prompt-suggestion.yml) if you do not want to modify code.

For a Pull Request, create a Markdown file under `src/content/prompts/` with this schema:

````md
---
title: "Minimal App Presentation"
summary: "A copy-ready template for a 30-second animated product presentation."
kind: "prompt"
category: "App Promotion"
tags: ["GSAP", "Product video"]
sourceNote: "Original idea inspired by a public reference; rewritten independently."
relatedUrl: "https://gsap.com/"
---

## Reusable prompt

```text
Create a 30-second product animation for [APP_NAME]...
```
````

Supported `kind` values: `prompt`, `workflow`.
Supported `category` values: `App Promotion`, `Motion Design`, `Video Production`, `Video Editing`, `Agent Skills`, `Game Development`.

- Use **English** everywhere.
- Rewrite and adapt ideas in your own words; do not copy whole articles or creators' text without permission.
- A named slash command from a social post is **not** a verified installable skill without a confirmed source.
- Keep placeholders such as `[APP_NAME]` rather than adding personal credentials.
- Identify licensing, privacy, platform, and export limitations where relevant.
- Include real, official project links only when verified.

## Editorial rules

- No rankings, star ratings, affiliate links, or sponsored placements.
- Official project links are strongly preferred. Never invent a URL.
- Avoid duplicated entries (the validator also blocks exact identity matches), personal setup notes, confidential information, and unverifiable monetary claims.
- Do not claim a tool is safe, profitable, free, open-source, or production-ready without checking its current documentation.
- Do not upload screenshots or copyrighted material without permission.
- Respect maintainers' licenses and trademarks.
- For corrections, link to reliable evidence whenever possible.

## Review and publication

Pull Requests are checked by the build workflow. Maintainers verify links, relevance, and duplicate entries before merging. When merged into `main`, the site is published via GitHub Pages.
