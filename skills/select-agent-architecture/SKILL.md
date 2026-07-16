---
name: select-agent-architecture
description: Convert a product requirement into a justified Agent architecture and framework choice across SDKs, coding agents, runtimes, MCP tools, A2A peers, memory, approvals, evaluation, and sandboxing. Use when designing an Agent product, comparing frameworks, choosing skills and tools, or deciding between OpenAI Agents SDK, LangGraph, CrewAI, Google ADK, Codex, Claude Code, OpenHands, or Hermes Agent.
---

# Select Agent Architecture

1. Extract the product goal, users, data sensitivity, side effects, latency, state duration, deployment target, language, budget, and approval points.
2. Run `npm run agent-kit -- recommend "<full requirement>" --json`.
3. Select one primary runtime. Add a second framework only when a protocol boundary justifies it.
4. Use MCP for tools/context and A2A only for independent remote agents. Do not use multi-Agent merely to imitate job titles.
5. Define memory lifetime, tool permissions, sandbox, traces/evals, failure recovery, and exit criteria before implementation.
6. Record the selected option, two rejected alternatives, migration boundary, and production risks.

Use `../../docs/framework-landscape.md` for the decision tree, then verify current official APIs before writing adapter code.
