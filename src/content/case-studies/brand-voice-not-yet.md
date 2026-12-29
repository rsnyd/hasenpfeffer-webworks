---
title: Teaching a model a brand's voice, then deciding not to use it
order: 5
where: Spices Inc
show: true
lesson: It learned to sound right before it learned to be right.
figure: { from: "0", to: "1.87", label: "made-up names per description, before and after training" }
---

## The problem

Generic AI writes generic product copy. Could a small model, trained on a store's own descriptions, write in the house voice?

## What I built

A training set from existing product descriptions, a tuned version of an open model, and a side-by-side test on 15 products it had never seen. The test scored structure, voice and, most importantly, invented facts.

## What happened

Voice scores doubled, from 1.53 to 3.07. So did the trouble: the tuned model invented an average of 1.87 names in each description, such as recipes and products that don't exist. The untrained model invented none.

So none of it went on the store.

## What it means for you

Training teaches a model how to write, not what is true. Facts have to come from your product data. I will tell you when the answer is "not yet".
