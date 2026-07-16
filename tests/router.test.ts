import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { recommend } from "../src/router.ts";
import { scaffold } from "../src/scaffold.ts";
import { safeOutputPath } from "../src/security.ts";

test("routes stateful approval workflows to LangGraph", () => {
  assert.equal(recommend("Python 长任务工作流，需要 checkpoint、状态恢复和人工审批", 1)[0].framework.id, "langgraph");
});

test("routes TypeScript realtime multi-agent products to OpenAI Agents SDK", () => {
  assert.equal(recommend("TypeScript 多 Agent 实时语音客服，使用 MCP tools 快速上线", 1)[0].framework.id, "openai-agents-js");
});

test("routes long-term personal assistant to Hermes", () => {
  assert.equal(recommend("做一个像钢铁侠一样的长期个人助理，跨会话记忆并自我改进", 1)[0].framework.id, "hermes-agent");
});

test("refuses output outside the working directory", () => {
  assert.throws(() => safeOutputPath("../escape", "C:\\workspace"), /当前目录内/);
});

test("scaffolds an OpenAI Agents TypeScript project", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "agent-kit-test-"));
  const previous = process.cwd();
  try {
    process.chdir(root);
    const result = scaffold("TypeScript 多 Agent 客服，支持实时语音和 MCP", "product", "openai-agents-js");
    assert.equal(result.framework.id, "openai-agents-js");
    assert.ok(fs.existsSync(path.join(root, "product", "src", "index.ts")));
    assert.ok(fs.existsSync(path.join(root, "product", "agent-kit.lock.json")));
    assert.match(fs.readFileSync(path.join(root, "product", "src", "index.ts"), "utf8"), /TypeScript 多 Agent 客服/);
  } finally {
    process.chdir(previous);
    fs.rmSync(root, { recursive: true, force: true });
  }
});
