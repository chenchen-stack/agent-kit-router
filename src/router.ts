import { FRAMEWORKS } from "./catalog.ts";
import type { Framework, Language, Recommendation, RequirementProfile } from "./types.ts";

const includesAny = (text: string, terms: string[]) => terms.some((term) => text.includes(term));

export function parseRequirement(raw: string): RequirementProfile {
  const text = raw.toLowerCase();
  let desiredLanguage: Language | undefined;
  if (includesAny(text, ["typescript", "ts", "node", "javascript", "前端"])) desiredLanguage = "typescript";
  if (includesAny(text, ["python", "py", "fastapi", "数据科学"])) desiredLanguage = "python";
  if (includesAny(text, [".net", "dotnet", "c#"])) desiredLanguage = "dotnet";
  return {
    raw,
    tokens: new Set(text.split(/[^\p{L}\p{N}+#.-]+/u).filter(Boolean)),
    desiredLanguage,
    wantsCoding: includesAny(text, ["编码", "代码", "coding", "github", "仓库", "修复", "开发项目", "claude code", "codex"]),
    wantsMultiAgent: includesAny(text, ["多agent", "多 agent", "multi-agent", "multi agent", "团队", "协作", "subagent"]),
    wantsStateful: includesAny(text, ["状态", "stateful", "持久", "checkpoint", "恢复", "长任务", "工作流", "分支"]),
    wantsRealtime: includesAny(text, ["实时", "realtime", "语音", "voice", "低延迟"]),
    wantsLocal: includesAny(text, ["本地", "local", "私有", "离线", "自托管"]),
    wantsEnterprise: includesAny(text, ["企业", "enterprise", "合规", "azure", "审计", "生产级"]),
    wantsFastPrototype: includesAny(text, ["快速", "原型", "prototype", "mvp", "马上"]),
    wantsLearningMemory: includesAny(text, ["长期记忆", "自我改进", "个人助理", "钢铁侠", "学习我", "跨会话"]),
    wantsA2A: includesAny(text, ["a2a", "agent2agent", "跨框架", "互操作"]),
    wantsMcp: includesAny(text, ["mcp", "tools", "工具", "插件", "外部系统"])
  };
}

function scoreFramework(framework: Framework, profile: RequirementProfile): Recommendation {
  let score = framework.maturity === "stable" ? 18 : framework.maturity === "active" ? 12 : 4;
  const reasons: string[] = [];
  const cautions = [...framework.tradeoffs];
  const text = profile.raw.toLowerCase();

  if (profile.desiredLanguage && framework.languages.includes(profile.desiredLanguage)) {
    score += 24;
    reasons.push(`匹配 ${profile.desiredLanguage} 技术栈`);
  } else if (profile.desiredLanguage && !framework.languages.includes("language-agnostic")) {
    score -= 14;
  }
  const checks: Array<[boolean, string, string]> = [
    [profile.wantsCoding, "coding", "适合代码仓库与软件工程任务"],
    [profile.wantsMultiAgent, "multi-agent", "支持多 Agent 协作"],
    [profile.wantsStateful, "stateful", "具备持久状态/工作流能力"],
    [profile.wantsRealtime, "realtime", "支持实时或语音场景"],
    [profile.wantsLocal, "local", "支持本地或自托管"],
    [profile.wantsEnterprise, "enterprise", "面向企业治理场景"],
    [profile.wantsFastPrototype, "rapid-prototype", "适合快速原型"],
    [profile.wantsLearningMemory, "memory", "具备跨会话记忆能力"],
    [profile.wantsA2A, "a2a", "支持 A2A 互操作"],
    [profile.wantsMcp, "mcp", "支持 MCP 工具生态"]
  ];
  for (const [wanted, capability, reason] of checks) {
    if (!wanted) continue;
    if (framework.capabilities.includes(capability)) {
      score += 18;
      reasons.push(reason);
    } else {
      score -= 5;
    }
  }
  for (const signal of framework.signals) {
    if (text.includes(signal.toLowerCase())) score += 7;
  }
  if (profile.wantsCoding && framework.kind === "sdk") score -= 8;
  if (!profile.wantsCoding && framework.kind === "coding-agent") score -= 10;
  if (framework.kind === "pattern") cautions.unshift("这是工程方法层，需要与一个实际运行时组合使用");
  if (reasons.length === 0) reasons.push(framework.strengths.slice(0, 2).join("、"));
  return { framework, score, reasons: [...new Set(reasons)], cautions };
}

export function recommend(raw: string, limit = 5): Recommendation[] {
  const profile = parseRequirement(raw);
  return FRAMEWORKS.map((framework) => scoreFramework(framework, profile))
    .sort((a, b) => b.score - a.score || a.framework.name.localeCompare(b.framework.name))
    .slice(0, limit);
}
