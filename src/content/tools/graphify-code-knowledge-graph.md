---
name: "Graphify"
summary: "A local codebase analyzer that builds a queryable knowledge graph from source ASTs and optionally enriches documents with agent-assisted semantic analysis."
category: "Developer Tools"
resourceType: "CLI / Developer Tool"
aiInvolvement: "Optional AI"
url: "https://github.com/Graphify-Labs/graphify"
repository: "https://github.com/Graphify-Labs/graphify"
aliases: ["Graphify-Labs/graphify","Graphify Code Graph"]
tags: ["Code analysis","AST","Knowledge graphs","Agent Skills","Tree-sitter"]
useCases: ["Map relationships among code symbols and modules in a large repository","Ask a coding agent about dependency and call relationships before refactoring"]
capabilities: ["Local deterministic source parsing and explicit graph edges","Commands and skills for graph queries and optional semantic processing of other files"]
requirements: ["Compatible Python CLI installation and language parsers","Local source access and a supported agent host for optional skill integration"]
limitations: ["Code graphs derived from static analysis cannot fully prove runtime behavior","Non-code document semantics may use external model inference and incur privacy or API costs","Large repositories can require memory, indexing time and targeted filtering"]
verification: "confirmed"
---

## Overview

Graphify's Apache-2.0 toolkit parses local source through AST tooling and supports a graph-based workflow. Its README distinguishes deterministic code mapping from optional semantic processing of documents, images and media.

**Official repository:** https://github.com/Graphify-Labs/graphify
