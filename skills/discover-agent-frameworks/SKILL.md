---
name: discover-agent-frameworks
description: Search, verify, and compare current Agent frameworks and coding-agent runtimes from official documentation and GitHub metadata. Use when a request asks for latest Agent frameworks, GitHub discovery, maintenance or license checks, Hermes Agent, Loop Engineering, Codex, Claude Code, OpenHands, MCP, or A2A ecosystem research.
---

# Discover Agent Frameworks

1. Run `npm run agent-kit -- search "<requirement keywords>" --json` from the `agent-kit` directory.
2. Treat results as candidates, not trusted dependencies. Verify official ownership, license, recent releases, security policy, docs, and archived status.
3. Separate embeddable SDKs, coding agents, full runtimes, and engineering patterns.
4. Prefer official repositories and primary documentation. Do not install, clone, or execute candidates during discovery.
5. Return a shortlist with evidence, risks, rejected options, and the date checked.

Use `../../docs/framework-landscape.md` for the curated baseline. Refresh volatile GitHub signals before claiming that a framework is current.
