---
title: "OpenCode tools"
date: 2026-07-12
description: "Two tools built around the OpenCode coding agent: one fixes Lombok support in Java projects, the other lets Claude Code and Codex delegate work to cheaper models."
tags: ["TypeScript", "Bun", "OpenCode", "Claude Code", "Codex", "Java"]
featured: true
links:
  - label: "opencode-worker"
    url: "https://github.com/franzmoca/opencode-worker"
  - label: "opencode-lombok"
    url: "https://github.com/franzmoca/opencode-lombok"
---

I built these two tools in 2026, while I was using OpenCode as a coding agent. Both were made for OpenCode v1 and I no longer actively support them. They solved problems I had at the time, and most of those problems have since gone away.

## opencode-worker

*July 2026*

Claude Code and Codex are good at planning and reviewing, but every file they read uses up context and subscription limits. [opencode-worker](https://github.com/franzmoca/opencode-worker) let them hand the heavier work to a cheaper open model running in OpenCode, then check the result.

It is a command-line tool with a plugin for each of the two agents. You ask for a task, such as exploring a repository, reviewing a diff or making a change, and a set of routing rules picks a suitable model. Exploration and reviews are read-only. Tasks that write files need explicit permission and return a diff to review. Long tasks can run in the background and be picked up again later.

## opencode-lombok

*February 2026 · [published on npm](https://www.npmjs.com/package/@franzmoca/opencode-lombok)*

Lombok generates Java code at compile time, so language servers such as JDTLS report false errors unless they are started with the Lombok agent. That setup is easy to forget or get wrong.

[opencode-lombok](https://github.com/franzmoca/opencode-lombok) looks for Lombok in Maven and Gradle projects, downloads `lombok.jar` if needed, and adds the right flag to `JAVA_TOOL_OPTIONS` so the language server picks it up. It does nothing when language servers are disabled, and keeps any options that are already set.

## Why I stopped needing them

Recent models have become much better at deciding on their own when and how to split up work, so detailed routing rules and guidelines help less than they did. Most coding agents have also dropped language server support, probably for the same reason: the models manage well without it. My guess is that reinforcement learning is behind much of this.

I have moved on too, and now mostly use Pi and dsh. It was a useful lesson in how quickly tooling built around the limits of today's models can become unnecessary.
