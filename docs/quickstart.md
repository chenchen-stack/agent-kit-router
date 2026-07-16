# 快速上手

## 下载

```powershell
git clone https://github.com/chenchen-stack/agent-kit-router.git
cd agent-kit-router
```

也可以在 GitHub 仓库页面点击 **Code → Download ZIP**，解压后进入目录。

## 环境检查

要求 Node.js 22.13 或更新版本：

```powershell
npm run doctor
```

核心路由、目录和项目生成不需要安装第三方依赖。

## 推荐框架

```powershell
npm run agent-kit -- recommend "Python 医疗研究 Agent，需要状态恢复、人工审批和 MCP 工具"
```

## 搜索 GitHub 最新框架

```powershell
npm run agent-kit -- search "healthcare agent MCP workflow"
```

未登录 GitHub 时使用公开 API 限额。可选配置 `GITHUB_TOKEN` 提高请求限额，不要把 token 写入仓库。

## 生成产品

```powershell
npm run agent-kit -- create "TypeScript 多 Agent 客服，支持实时语音和 MCP" --out projects/support-agent
cd projects/support-agent
```

生成目录包含框架锁定信息、环境变量示例、源码与运行说明。依赖不会自动安装；先检查生成内容，再按照 README 执行安装命令。
