# Agent Kit operating guide

## Goal

Maintain a thin, deterministic router that discovers, evaluates, and scaffolds existing Agent frameworks. Do not turn this project into another model orchestration runtime.

## Rules

- Prefer official repositories and documentation.
- Keep `catalog.ts` curated; use GitHub search for freshness, not automatic trust.
- Never clone, install, or execute a discovered repository without explicit approval.
- Keep core commands runnable on Node.js 22 without third-party dependencies.
- Only tested first-class templates may emit SDK-specific code.
- Run `npm test` and a `create` smoke test after routing or scaffolding changes.

MCP connects tools/context; A2A connects independent agents; AGENTS.md and skills carry operating knowledge.
