#!/usr/bin/env node
/**
 * @file: check-content-marketing-consistency.mjs
 * @description: 域文档一致性门禁（默认内容营销，可传域目录名）— 断链 / 品牌 / 状态 / file 字段 / 双副本
 * @author: YanYuCloudCube Team
 * @version: v1.2.0
 * @created: 2026-11-26
 * @updated: 2026-12-16
 * @status: active
 * @tags: [scripts],[docs],[content-marketing],[knowledge-hub],[ci]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const domainName = process.argv[2] ?? "YYC3-Family-AI-Agent-内容营销";
const label = domainName.split("-").slice(-1)[0];
const domain = path.join(
  repoRoot,
  "docs",
  "YYC3-AI-Family-Agent",
  domainName,
);

const failures = [];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      walk(full, out);
    } else if (entry.name.endsWith(".md")) {
      out.push(full);
    }
  }
  return out;
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

if (!fs.existsSync(domain)) {
  // 检查对象是未入库的 Standards 治理仓（远端 NAS Gitea）；未检出时跳过而非失败，
  // GitHub CI 已移除本步骤，本脚本仅服务本机 precommit 与 Standards 仓门禁
  console.warn(`ℹ️ ${label}域目录不存在（治理仓未检出），跳过域文档门禁: ${domain}`);
  process.exit(0);
}

const files = walk(domain);

// 1. 品牌 / 占位 / 状态 / file 字段
for (const file of files) {
  const rel = path.relative(domain, file);
  const text = read(file);

  if (text.includes("YYC³")) failures.push(`${rel}: 品牌上标 YYC³ 残留`);
  if (text.includes("自动补齐")) failures.push(`${rel}: 存在“自动补齐·待人工校对”占位`);
  if (/^status:\s*draft\s*$/m.test(text)) failures.push(`${rel}: status 仍为 draft`);

  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (fm) {
    const fileField = fm[1].match(/^file:\s*(.+)$/m);
    if (fileField && fileField[1].trim() !== path.basename(file)) {
      failures.push(`${rel}: file 字段(${fileField[1].trim()}) 与实际文件名不一致`);
    }
  } else {
    failures.push(`${rel}: 缺少 frontmatter`);
  }
}

// 2. 相对链接可解析
for (const file of files) {
  const rel = path.relative(domain, file);
  const text = read(file);
  for (const match of text.matchAll(/\]\(([^)]+)\)/g)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith("#")) continue;
    if (/^(https?:|mailto:|tel:)/.test(raw)) continue;
    const target = path.normalize(
      path.join(path.dirname(file), raw.split("#")[0]),
    );
    if (!fs.existsSync(target)) failures.push(`${rel}: 断链 -> ${raw}`);
  }
}

// 3. 双副本内容一致（仅相对链接前缀允许不同）
const copyRoot = path.join(domain, "YYC3-AI-Family-Agent");
const copyDocs = path.join(
  domain,
  "docs",
  "04-YYC3-AI-FAmily-智能体-技能与人格",
  `YYC3-AI-Family-${label}`,
);

function normalizeLinks(text) {
  return text.replace(/(\.\.\/)+(docs\/)?03-YYC3/g, "03-YYC3");
}

if (fs.existsSync(copyRoot) && fs.existsSync(copyDocs)) {
  for (const entry of fs.readdirSync(copyRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || !entry.name.startsWith("yyc3-")) continue;
    for (const name of ["README.md", "SKILL.md", "Prompt.md"]) {
      const a = path.join(copyRoot, entry.name, name);
      const b = path.join(copyDocs, entry.name, name);
      if (!fs.existsSync(a) || !fs.existsSync(b)) {
        failures.push(`双副本缺失: ${entry.name}/${name}`);
        continue;
      }
      if (normalizeLinks(read(a)) !== normalizeLinks(read(b))) {
        failures.push(`双副本内容漂移: ${entry.name}/${name}`);
      }
    }
  }
} else {
  console.log(`ℹ️ ${label}域无可选双副本目录，跳过多副本一致性检查`);
}

// 报告
const summary = {
  scanned: files.length,
  failures: failures.length,
};

if (failures.length > 0) {
  console.error(`❌ ${label}域一致性校验失败（扫描 ${summary.scanned} 份，问题 ${summary.failures} 项）`);
  for (const item of failures) console.error(`  - ${item}`);
  process.exit(1);
}

console.log(`✅ ${label}域一致性校验通过（${summary.scanned} 份 md，0 问题）`);
