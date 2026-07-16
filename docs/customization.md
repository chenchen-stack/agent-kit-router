# 扩展调用器

## 添加框架

在 `src/catalog.ts` 添加 `Framework` 条目，至少填写：

- 唯一 `id`
- 类型：`sdk`、`coding-agent`、`runtime` 或 `pattern`
- 官方仓库和文档
- 许可证
- 能力、匹配信号、优势和限制
- 成熟度

仅当 SDK API 已通过测试时，才添加框架专属模板。否则使用通用适配器，并要求用户复核官方文档。

## 添加 Skill

每个 skill 使用独立目录和 `SKILL.md`，frontmatter 只包含 `name` 与 `description`。可选 UI 元数据放在 `agents/openai.yaml`。

## 添加 Tool

在 `tools/` 中添加 JSON manifest，明确：工具名、描述、输入 schema、实现入口和副作用等级。涉及写入、安装、外部消息或危险命令的工具必须要求审批。

## 接入 MCP 与 A2A

- MCP 用于连接工具、数据源和上下文。
- A2A 用于独立 Agent 之间的发现、任务和消息交换。
- 不要用 A2A 替代进程内函数调用，也不要为简单流程创建不必要的多 Agent 网络。
