---
name: "Crawl4AI"
summary: "An asynchronous Python crawler and hosted extraction API for converting web pages into Markdown and structured data for agent and retrieval workflows."
category: "Web & Monitoring"
resourceType: "Library / Framework"
aiInvolvement: "Optional AI"
url: "https://github.com/unclecode/crawl4ai"
repository: "https://github.com/unclecode/crawl4ai"
aliases: ["Crawl4AI Cloud"]
tags: ["Web crawling","RAG","Markdown","Python","Data extraction"]
useCases: ["Prepare authorized web content for retrieval-augmented generation","Extract structured page content for automated research"]
capabilities: ["Python and Docker self-hosted crawler","Markdown output and structured extraction","Hosted API with separate account and usage terms"]
requirements: ["Python/browser dependencies or documented Docker deployment","Cloud API key for hosted service; optional model credentials for model-assisted extraction"]
limitations: ["Dynamic sites, restrictions and page structure affect extraction quality","Hosted credits and pricing may change; self-hosting requires compute","Respect site terms, privacy, rate limits and data-retention requirements"]
verification: "confirmed"
---

The [upstream repository](https://github.com/unclecode/crawl4ai) describes an Apache-2.0 crawler and a separate hosted service. The cloud README advertises a limited free monthly credit allowance at review time; verify current pricing before relying on it. Local extraction need not involve an LLM.
