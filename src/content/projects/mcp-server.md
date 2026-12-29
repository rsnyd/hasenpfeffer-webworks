---
title: MCP server for Drupal developers
order: 6
status: in progress
kind: Developer tools
summary: Gives AI coding assistants real Drupal knowledge, so developers stop pasting the same context into every prompt.
built_with: [Python, Model Context Protocol]
repo: https://github.com/rsnyd/drupal-mcp-server
---

MCP, the Model Context Protocol, is a standard way to give an AI assistant tools it can use. This server gives any assistant that supports it a set of Drupal ones.

## In the first version

- Explains a Drupal hook: what it does, its signature and when to use it
- Reads a services file and lists what is in it
- Writes the starting code for a custom content entity
- Keeps a reference list of common hooks to hand

The first version is on GitHub, with setup steps for Claude Code and Claude Desktop.
