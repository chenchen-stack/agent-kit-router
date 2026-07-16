import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const skills = ["discover-agent-frameworks", "select-agent-architecture", "scaffold-agent-product"];

test("skills have valid minimal frontmatter and matching UI prompts", () => {
  for (const name of skills) {
    const root = path.resolve("skills", name);
    const skill = fs.readFileSync(path.join(root, "SKILL.md"), "utf8");
    const ui = fs.readFileSync(path.join(root, "agents", "openai.yaml"), "utf8");
    assert.match(skill, /^---\r?\nname: [a-z0-9-]+\r?\ndescription: .+\r?\n---/);
    assert.match(skill, new RegExp(`name: ${name}`));
    assert.doesNotMatch(skill, /\[TODO/);
    assert.match(ui, /short_description: ".{25,64}"/);
    assert.match(ui, new RegExp(`default_prompt: ".*\\$${name}`));
  }
});

test("tool manifests are valid JSON with explicit side effects", () => {
  for (const file of fs.readdirSync("tools")) {
    const tool = JSON.parse(fs.readFileSync(path.join("tools", file), "utf8"));
    assert.equal(typeof tool.name, "string");
    assert.equal(tool.inputSchema.type, "object");
    assert.match(tool.sideEffects, /read|write/);
  }
});
