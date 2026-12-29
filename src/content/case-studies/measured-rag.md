---
title: Finding out whether better search gives better answers
order: 1
where: Own project
permission: own work
lesson: The fancy option lost until one more step was added. Only the test set showed it.
figure: { from: "4.11", to: "4.32", label: "average answer score out of 5, plain search against the best of three" }
---

## The problem

Most AI question-answering demos look fine on a handful of questions and then fail quietly in use. Without a fixed set of test questions, nobody can say whether a change made the answers better or worse.

## What I built

A question-answering system over Drupal's Entity API documentation, with three ways of searching side by side:

1. **Meaning search:** finds passages that mean something similar to the question.
2. **Combined search:** adds keyword matching to the first.
3. **Combined search with a reranker:** a second model puts the found passages in a better order.

Each one answered the same 30 questions. A second AI model scored every answer against a reference answer for accuracy, completeness and relevance.

## What happened

Adding keyword search on its own did not help: 4.02 out of 5, against 4.11 for meaning search alone. The reranker brought it to 4.32, with the biggest gain on the hardest questions. It also made answers about seven seconds slower.

This was one run for each option on a small test set, so I read the gap between the first two as noise and the reranker's gain as likely real.

## What it means for you

The right setup depends on your documents. A test set tells you which option is worth paying for, before you pay for it.
