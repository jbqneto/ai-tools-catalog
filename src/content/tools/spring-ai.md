---
name: "Spring AI"
summary: "Java framework for integrating language models, embeddings, vector databases, retrieval-augmented generation and model tools into Spring applications."
category: "Developer Tools"
resourceType: "Library / Framework"
aiInvolvement: "AI ecosystem"
url: "https://spring.io/projects/spring-ai/"
repository: "https://github.com/spring-projects/spring-ai"
aliases: []
tags: ["Java","Spring Boot","RAG","Embeddings","MCP"]
useCases: ["Build enterprise Java applications that retrieve documents and invoke models"]
capabilities: ["Chat and embedding abstractions","Vector store integration","RAG advisors","Tool calling and MCP support"]
requirements: ["Compatible Java and Spring Boot versions","Configured model provider and optional vector store"]
limitations: ["Model usage costs and data handling depend on provider; retrieved context does not guarantee factual answers.","Check compatibility and API stability for the selected release."]
verification: "confirmed"
---

The [Spring AI reference](https://docs.spring.io/spring-ai/reference/) documents model integration, RAG and tool calling. For predictive ML, pair a suitable model runtime with Spring services rather than assuming an LLM replaces validated classifiers.
