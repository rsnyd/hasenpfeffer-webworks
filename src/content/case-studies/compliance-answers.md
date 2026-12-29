---
title: Answering food-safety questionnaires with the clause cited
order: 2
where: Spices Inc
show: true
lesson: How the documents were cut up mattered far more than how they were searched.
figure: { from: "73.5%", to: "97.1%", label: "answers that cited the right clause, on a 34-question test set" }
---

## The problem

Customers of a food company send long safety questionnaires. The answers sit across certification documents, and finding and citing the right clause by hand is slow.

## What I built

A Drupal module that searches the certification documents and drafts each answer with the clause it came from. When the documents don't support an answer, it says UNKNOWN instead of guessing. A person reviews and signs every form.

Every design choice was tested on 34 questions, after first measuring how much the scoring itself wobbles.

## What happened

Splitting the documents at clause boundaries, rather than every so many characters, raised correct citations from 73.5% to 97.1%. More elaborate search methods made no measurable difference, so the simple one stayed.

It is a working prototype, not yet in daily use.

## What it means for you

If your business runs on procedures, policies or manuals, their structure is worth more than a bigger model. And "I don't know" is a feature.
