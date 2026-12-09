---
name: "pgvector"
summary: "PostgreSQL extension for storing vectors and performing exact or approximate nearest-neighbor similarity searches inside a relational database."
category: "Data & Documents"
resourceType: "Library / Framework"
aiInvolvement: "No AI required"
url: "https://github.com/pgvector/pgvector"
repository: "https://github.com/pgvector/pgvector"
aliases: []
tags: ["PostgreSQL","Vector search","Embeddings","RAG"]
useCases: ["Store embeddings alongside relational business data"]
capabilities: ["Vector distance operators","HNSW and IVFFlat indexes","SQL integration"]
requirements: ["Supported PostgreSQL installation with pgvector extension enabled"]
limitations: ["Does not generate embeddings; index tuning, recall, storage and query performance require evaluation."]
verification: "confirmed"
---

The [project documentation](https://github.com/pgvector/pgvector) describes vector types, distance functions and approximate indexes. It can act as a retrieval backend for RAG without requiring a separate vector database.
