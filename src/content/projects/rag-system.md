---
title: RAG system with its own test set
order: 5
status: built
kind: AI search and answers
summary: A question-answering system over Drupal documentation, written from scratch and scored on 30 test questions with three ways of searching.
built_with: [Python, Claude, Voyage embeddings, Chroma, Langfuse]
case_study: measured-rag
todo: Add a link to the code or a demo.
---

RAG stands for retrieval-augmented generation: the system finds the right passages in your documents first, then writes an answer from them.

This one answers questions about Drupal's Entity API. It has no framework in it, so every step can be read and changed. It was built to answer one question: does a cleverer search actually give better answers?
