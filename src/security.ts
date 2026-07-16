import path from "node:path";
import fs from "node:fs";

export function safeOutputPath(rawPath: string, cwd = process.cwd()): string {
  const target = path.resolve(cwd, rawPath);
  const relative = path.relative(cwd, target);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error("输出目录必须位于当前目录内");
  }
  if (target === path.parse(target).root || target === cwd) {
    throw new Error("拒绝把当前目录或磁盘根目录作为生成目标");
  }
  return target;
}

export function assertEmptyTarget(target: string): void {
  if (!fs.existsSync(target)) return;
  const entries = fs.readdirSync(target);
  if (entries.length > 0) throw new Error(`目标目录非空：${target}`);
}

export function redactToken(value: string): string {
  return value.replace(/(gh[pousr]_[A-Za-z0-9_]{10,}|sk-[A-Za-z0-9_-]{10,})/g, "[REDACTED]");
}
