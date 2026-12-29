---
title: House rules for AI coding assistants on a live store
order: 4
where: Spices Inc
show: true
lesson: Short rules, each tied to a real mistake, beat a long rulebook.
figure: { from: "2,500", to: "170", label: "lines in the rulebook, before and after the rewrite" }
---

## The problem

AI coding assistants make fast, confident changes. On a store that takes real orders, without shared rules, they repeat old mistakes and miss how the team works.

## What I built

A rules file that the assistants read before they touch the code. It has guided AI-assisted work on the store for two years. In late 2026 I cut it from about 2,500 lines to about 170 and kept only the rules that came from a real failure.

## What happened

One example: an assistant once made its change on the wrong branch, because the branch had been switched while it was working. The new file has one line for that: check the branch first. It hasn't happened since. That is encouraging, not proof.

## What it means for you

If your team already codes with AI, a page of rules drawn from your own mistakes is a good first step.
