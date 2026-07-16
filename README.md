# Agent Kit Router

[![CI](https://github.com/chenchen-stack/agent-kit-router/actions/workflows/ci.yml/badge.svg)](https://github.com/chenchen-stack/agent-kit-router/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node 22+](https://img.shields.io/badge/Node.js-22%2B-green.svg)](https://nodejs.org/)

一个可运行的 Agent 框架发现、选择与项目生成器。输入产品需求，它会判断应该使用 Agent SDK、编码代理、完整个人运行时还是工程模式，并能从 GitHub 搜索最新候选框架。

## 核心能力

- 自然语言需求路由，无需 LLM 或 API Key。
- 实时 GitHub 搜索，按相关性、活跃度、采用度、许可证和风险评分。
- 内置 OpenAI Agents SDK、LangGraph、CrewAI、Google ADK 等项目模板。
- 为 Codex、Claude Code、OpenHands 生成 `AGENTS.md`、skills 与安全合约。
- 为 Hermes Agent 等 OpenAI-compatible 运行时生成 API bridge。
- MCP 工具层、A2A Agent 互操作层和 skills 知识层分离。
- 默认不克隆、不安装、不执行搜索到的第三方代码。

## 下载

```powershell
git clone https://github.com/chenchen-stack/agent-kit-router.git
cd agent-kit-router
```

也可点击 GitHub 的 **Code → Download ZIP**。

## 立即运行

要求 Node.js 22.13+，核心调用器无需安装依赖：

```powershell
npm run doctor
npm run agent-kit -- catalog
npm run agent-kit -- recommend "做一个支持审批、长期状态和人工介入的医疗研究 Agent"
npm run agent-kit -- search "stateful healthcare agent MCP"
npm run agent-kit -- create "TypeScript 多 Agent 客服，支持 MCP 和语音" --out projects/support-agent
```

## 快速选型

| 场景 | 优先评估 |
| --- | --- |
| TypeScript、多 Agent、语音 | OpenAI Agents SDK |
| 状态图、断点恢复、人工审批 | LangGraph |
| 角色明确的多 Agent MVP | CrewAI |
| Gemini、Google Cloud、A2A | Google ADK |
| Azure、.NET、企业治理 | Microsoft Agent Framework |
| 本地代码仓库 | Codex、Claude Code、OpenHands |
| 长期个人助理和技能循环 | Hermes Agent + 强沙箱 |
| 计划—执行—验证—修复 | Loop Engineering 模式 + 实际运行时 |

## 文档

- [快速上手](docs/quickstart.md)
- [命令参考](docs/command-reference.md)
- [框架版图与决策推演](docs/framework-landscape.md)
- [扩展框架、Skills 与 Tools](docs/customization.md)
- [安全策略](SECURITY.md)
- [贡献说明](CONTRIBUTING.md)

## 安全边界

GitHub 热度不是可信度。引入新框架前必须验证官方所有者、许可证、最近提交、发布记录、安全策略、依赖树、遥测、凭证范围和沙箱边界。`search` 只读取公开元数据；第三方安装需要明确确认。

## License

[MIT](LICENSE)
