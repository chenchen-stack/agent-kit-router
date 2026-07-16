# 命令参考

## catalog

列出内置框架：

```powershell
npm run agent-kit -- catalog
npm run agent-kit -- catalog --json
```

## inspect

查看框架元数据：

```powershell
npm run agent-kit -- inspect langgraph
```

## recommend

本地需求路由，不发送需求到外部服务：

```powershell
npm run agent-kit -- recommend "需求" --limit 5
npm run agent-kit -- recommend "需求" --json
```

## search

查询 GitHub 公共 Repository Search API：

```powershell
npm run agent-kit -- search "MCP skills" --limit 10
npm run agent-kit -- search "coding agent sandbox" --json
```

结果包含 stars、license、最近推送、风险标记和综合评分。搜索结果只是候选项，不代表已通过安全审核。

## create

自动选型：

```powershell
npm run agent-kit -- create "需求" --out projects/my-agent
```

指定框架：

```powershell
npm run agent-kit -- create "需求" --out projects/my-agent --framework openai-agents-js
```

可用 ID 通过 `catalog` 查询。目标目录必须位于当前目录内且为空。

## doctor

检查 Node、Git、目录写权限和可选凭证是否存在：

```powershell
npm run doctor
```
