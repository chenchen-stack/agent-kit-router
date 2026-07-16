# Agent 框架版图与推演

资料核对日期：2026-07-16。版本、活跃度和许可证会变化；运行 `agent-kit search` 获取当前 GitHub 元数据，并在采用前复核官方仓库。

## 四层架构

1. **产品层**：用户入口、业务流程、权限、计费、评估和观测。
2. **编排层**：OpenAI Agents SDK、LangGraph、CrewAI、Google ADK、Microsoft Agent Framework、Pydantic AI、Mastra。
3. **运行时层**：Codex、Claude Code、OpenHands、Hermes Agent。它们拥有文件、终端、会话或沙箱，不应与普通 SDK 混为一类。
4. **协议层**：MCP 连接工具与上下文；A2A 连接独立 Agent；AGENTS.md/skills 承载可移植操作知识。

## 经核对的项目

| 项目 | 类型 | 适用重点 | 官方来源 |
| --- | --- | --- | --- |
| OpenAI Agents SDK JS | SDK | 轻量多 Agent、handoff、tools、guardrails、sessions、tracing、realtime | https://github.com/openai/openai-agents-js |
| LangGraph | SDK | 长任务、状态图、checkpoint、human-in-loop | https://github.com/langchain-ai/langgraph |
| CrewAI | SDK | 角色式团队和快速多 Agent 原型 | https://github.com/crewAIInc/crewAI |
| Google ADK | SDK | code-first、MCP、A2A、评估、Google Cloud | https://github.com/google/adk-python |
| Microsoft Agent Framework | SDK | Python/.NET、企业多 Agent、Azure | https://github.com/microsoft/agent-framework |
| Pydantic AI | SDK | Python 强类型、结构化输出和测试 | https://github.com/pydantic/pydantic-ai |
| Mastra | SDK | TypeScript workflows、RAG、evals | https://github.com/mastra-ai/mastra |
| Codex | 编码代理 | 本地仓库、补丁、命令、skills、MCP | https://github.com/openai/codex |
| Claude Code | 编码代理 | 终端编码、CLAUDE.md、skills、hooks、MCP | https://docs.anthropic.com/en/docs/claude-code/overview |
| OpenHands | 编码代理/SDK | 软件工程 Agent、沙箱、远程执行 | https://github.com/OpenHands/OpenHands |
| Hermes Agent | 个人 Agent 运行时 | 长期记忆、自生成 skills、多渠道、定时和委派 | https://github.com/NousResearch/hermes-agent |
| MCP | 工具协议 | 标准化 tools/resources/prompts | https://github.com/modelcontextprotocol/modelcontextprotocol |
| A2A | Agent 协议 | discovery、任务和跨框架互操作 | https://a2a-protocol.org/ |

## 名称判断

- **Hermes Agent** 对应 Nous Research 的完整个人 Agent 运行时，不只是编排 SDK。接入公开网页、邮件、群聊或不可信 MCP 时，应采用容器/远程沙箱与最小权限凭证。
- **Loop Engineering** 当前存在多个同名内容和实现，更适合作为闭环工程模式：计划、执行、验证、修复、记录证据。实际执行仍需 Codex、Claude Code、OpenHands、LangGraph 等运行时。
- **Claude Code/Codex** 是编码代理，不是通用业务 Agent SDK。产品化集成需要 CLI/SDK/API、受控工作区和权限层。

## 决策树

1. 修改代码仓库：Codex/Claude Code/OpenHands。
2. 长期个人助理并跨会话学习：Hermes Agent 或自建 memory + runtime。
3. 复杂状态、审批、暂停恢复：LangGraph。
4. TypeScript 快速产品、工具调用或语音：OpenAI Agents SDK；全栈工作流同时评估 Mastra。
5. Google Cloud/A2A：Google ADK。
6. Azure/.NET/企业治理：Microsoft Agent Framework。
7. 角色明确的多 Agent MVP：CrewAI。

## 上线门槛

- 固定依赖版本，不直接依赖 `main`。
- 工具按只读、可逆写入、外部副作用和危险执行分级审批。
- Web、GitHub、MCP 返回均视为不可信输入。
- 凭证不进入 Agent 工作区，按工具和环境最小化授权。
- 保存 trace、tool call、成本、延迟、失败原因和人工接管点。
- 用固定 eval 集评估正确性、越权率、循环终止、恢复能力和成本。
- 框架适配器与业务逻辑解耦，保留替换路径。
