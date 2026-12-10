---
name: "Scrapy"
summary: "A Python framework for building web crawlers and extracting structured data with configurable spiders, selectors, item pipelines and feed exports."
category: "Web & Monitoring"
resourceType: "Library / Framework"
aiInvolvement: "No AI required"
url: "https://docs.scrapy.org/en/latest/"
repository: "https://github.com/scrapy/scrapy"
aliases: []
tags: ["Python","Web crawling","Data extraction","ETL"]
useCases: ["Collect structured data from permitted websites","Build repeatable crawling and extraction jobs"]
capabilities: ["Spider-based crawling and request scheduling","CSS and XPath selectors, item pipelines and feed exports","Configurable concurrency and request behavior"]
requirements: ["Supported Python environment","Site-specific extraction rules and authorized access"]
limitations: ["JavaScript-heavy pages may need separate rendering integration","Site changes and access restrictions affect extraction reliability","Respect robots directives, rate limits, privacy requirements and site terms"]
verification: "confirmed"
---

The [official documentation](https://docs.scrapy.org/en/latest/) describes spiders, selectors, pipelines and feed exports. Scrapy is useful for deterministic extraction at scale and does not require an LLM. It is not a browser-control agent.
