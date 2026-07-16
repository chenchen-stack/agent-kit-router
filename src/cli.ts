#!/usr/bin/env node
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { FRAMEWORKS, getFramework } from "./catalog.ts";
import { searchGithub } from "./github.ts";
import { recommend } from "./router.ts";
import { scaffold } from "./scaffold.ts";
import { redactToken } from "./security.ts";

const args = process.argv.slice(2);
const command = args.shift() ?? "help";

function option(name: string): string | undefined {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}
function flag(name: string): boolean { return args.includes(name); }
function positional(): string[] {
  const values: string[] = [];
  for (let index = 0; index < args.length; index++) {
    if (args[index].startsWith("--")) {
      if (!args[index].includes("=") && args[index + 1] && !args[index + 1].startsWith("--")) index++;
      continue;
    }
    values.push(args[index]);
  }
  return values;
}
function printJson(value: unknown): void { console.log(JSON.stringify(value, null, 2)); }

function help(): void {
  console.log(`Agent Kit Router\n\nCommands:\n  catalog [--json]\n  recommend \"需求\" [--limit 5] [--json]\n  search \"关键词\" [--limit 10] [--json]\n  create \"需求\" --out projects/name [--framework id] [--install --yes]\n  inspect <framework-id>\n  doctor\n\nExamples:\n  npm run agent-kit -- recommend \"做一个有审批和持久状态的医疗研究 Agent\"\n  npm run agent-kit -- search \"coding agent mcp skills\"\n  npm run agent-kit -- create \"TypeScript 多 Agent 客服\" --out projects/support-agent\n`);
}

async function main(): Promise<void> {
  if (command === "help" || command === "--help" || command === "-h") return help();
  if (command === "catalog") {
    if (flag("--json")) return printJson(FRAMEWORKS);
    for (const framework of FRAMEWORKS) console.log(`${framework.id.padEnd(28)} ${framework.kind.padEnd(13)} ${framework.name}`);
    return;
  }
  if (command === "inspect") {
    const framework = getFramework(positional()[0] ?? "");
    if (!framework) throw new Error("请提供有效的 framework-id；先运行 catalog");
    return printJson(framework);
  }
  if (command === "recommend") {
    const requirement = positional().join(" ");
    if (!requirement) throw new Error("请提供需求描述");
    const result = recommend(requirement, Number(option("--limit") ?? 5));
    if (flag("--json")) return printJson(result);
    result.forEach((item, index) => {
      console.log(`${index + 1}. ${item.framework.name} [${item.framework.id}] score=${item.score}`);
      console.log(`   原因：${item.reasons.join("；")}`);
      console.log(`   注意：${item.cautions[0] ?? "无"}`);
    });
    return;
  }
  if (command === "search") {
    const query = positional().join(" ");
    if (!query) throw new Error("请提供 GitHub 搜索关键词");
    const result = await searchGithub(query, Number(option("--limit") ?? 10));
    if (flag("--json")) return printJson(result);
    result.forEach((repo, index) => console.log(`${index + 1}. ${repo.fullName} score=${repo.score} stars=${repo.stars} license=${repo.license ?? "?"}\n   ${repo.url}\n   ${repo.description}\n   risks=${repo.riskFlags.join(",") || "none"}`));
    return;
  }
  if (command === "create") {
    const requirement = positional().join(" ");
    const out = option("--out");
    if (!requirement || !out) throw new Error("用法：create \"需求\" --out projects/name [--framework id]");
    const result = scaffold(requirement, out, option("--framework"));
    console.log(`已生成 ${result.framework.name}: ${result.target}`);
    result.files.forEach((file) => console.log(`  + ${file}`));
    if (result.install) console.log(`建议安装命令：${result.install}`);
    if (flag("--install")) {
      if (!flag("--yes")) throw new Error("安装第三方依赖需要同时传入 --yes；生成文件已保留");
      const installableFrameworks = new Set(["openai-agents-js", "langgraph", "crewai", "google-adk"]);
      if (!installableFrameworks.has(result.framework.id)) {
        throw new Error(`框架 ${result.framework.id} 尚无经过端到端验证的自动安装适配器；请按官方文档手动安装`);
      }
      const install = result.install;
      if (!install) throw new Error("该适配器没有自动安装命令");
      const [program, ...installArgs] = install.split(" ");
      const allowedPrograms = new Set(["npm", "python"]);
      if (!allowedPrograms.has(program)) throw new Error(`拒绝执行未列入允许列表的安装器：${program}`);
      execFileSync(program, installArgs, { cwd: result.target, stdio: "inherit", shell: process.platform === "win32" });
    }
    return;
  }
  if (command === "doctor") {
    const checks = {
      node: process.version,
      nodeSupported: Number(process.versions.node.split(".")[0]) >= 22,
      git: "missing",
      githubToken: Boolean(process.env.GITHUB_TOKEN),
      openaiKey: Boolean(process.env.OPENAI_API_KEY),
      cwdWritable: false
    };
    try { checks.git = execFileSync("git", ["--version"], { encoding: "utf8" }).trim(); } catch {}
    try { fs.accessSync(process.cwd(), fs.constants.W_OK); checks.cwdWritable = true; } catch {}
    printJson(checks);
    if (!checks.nodeSupported || checks.git === "missing" || !checks.cwdWritable) process.exitCode = 1;
    return;
  }
  throw new Error(`未知命令：${redactToken(command)}`);
}

main().catch((error) => {
  console.error(`agent-kit: ${redactToken(error instanceof Error ? error.message : String(error))}`);
  process.exitCode = 1;
});
