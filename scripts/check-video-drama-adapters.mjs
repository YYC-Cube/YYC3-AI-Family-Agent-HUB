#!/usr/bin/env node
/**
 * @file: check-video-drama-adapters.mjs
 * @description: 视频短剧域 SKILL/Prompt 适配层一致性门禁 — 8 角色必备文件、章节、方法与命名
 * @author: YanYuCloudCube Team
 * @version: v1.1.0
 * @created: 2026-11-26
 * @updated: 2026-12-16
 * @status: active
 * @tags: [scripts],[video-drama],[skill],[prompt],[ci]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const domain = path.join(
  repoRoot,
  "docs",
  "YYC3-AI-Family-Agent",
  "YYC3-AI-Family-Agent-视频短剧",
);

const ROLES = [
  ["01-元启天枢-决策中枢", "元启·天枢", "YuanQiTianShuAgent", "yyc3-meta-oracle"],
  ["02-智云守护-安全官", "智云·守护", "ZhiYunShouHuAgent", "yyc3-sentinel"],
  ["03-格物宗师-质量官", "格物·宗师", "GeWuZongShiAgent", "yyc3-master"],
  ["04-创想灵韵-创意官", "创想·灵韵", "ChuangXiangLingYunAgent", "yyc3-creative"],
  ["05-言启千行-导航员", "言启·千行", "YanQiQianHangAgent", "yyc3-navigator"],
  ["06-语枢万物-思考者", "语枢·万物", "YuShuWanWuAgent", "yyc3-thinker"],
  ["07-预见先知-预言家", "预见·先知", "YuJianXianZhiAgent", "yyc3-prophet"],
  ["08-知遇伯乐-推荐官", "知遇·伯乐", "ZhiYuBoLeAgent", "yyc3-bolero"],
];

const SKILL_SECTIONS = ["方法与技能映射", "域技能索引", "运行时契约", "降级与验收"];
const PROMPT_SECTIONS = ["身份", "核心定位", "核心职责", "工作原则", "标准工作流程", "输出规范", "权限与约束", "运行时协议", "视频短剧场景特殊要求"];

const failures = [];

if (!fs.existsSync(domain)) {
  // 同 check-content-marketing-consistency.mjs：治理仓未检出时跳过（CI 已移除本步骤）
  console.warn(`ℹ️ 视频短剧域目录不存在（治理仓未检出），跳过适配层门禁: ${domain}`);
  process.exit(0);
}

for (const [dir, cn, cls, agentId] of ROLES) {
  const base = path.join(domain, dir);
  const files = ["README.md", "API.md", "SKILL.md", "Prompt.md"];
  for (const f of files) {
    if (!fs.existsSync(path.join(base, f))) {
      failures.push(`${dir}: 缺少 ${f}`);
      continue;
    }
    const text = fs.readFileSync(path.join(base, f), "utf8");
    if (!new RegExp(`^agent_id:\\s*${agentId}\\s*$`, "m").test(text)) {
      failures.push(`${dir}/${f}: agent_id 应为 ${agentId}`);
    }
  }

  const readme = fs.existsSync(path.join(base, "README.md"))
    ? fs.readFileSync(path.join(base, "README.md"), "utf8")
    : "";
  const api = fs.existsSync(path.join(base, "API.md"))
    ? fs.readFileSync(path.join(base, "API.md"), "utf8")
    : "";
  const skill = fs.existsSync(path.join(base, "SKILL.md"))
    ? fs.readFileSync(path.join(base, "SKILL.md"), "utf8")
    : "";
  const prompt = fs.existsSync(path.join(base, "Prompt.md"))
    ? fs.readFileSync(path.join(base, "Prompt.md"), "utf8")
    : "";

  if (!readme.includes(cn)) failures.push(`${dir}: README 未出现中文名 ${cn}`);
  if (!readme.includes(cls) && !api.includes(cls)) failures.push(`${dir}: README/API 未出现类名 ${cls}`);

  for (const s of SKILL_SECTIONS) {
    if (!skill.includes(s)) failures.push(`${dir}/SKILL.md: 缺少章节「${s}」`);
  }
  for (const s of PROMPT_SECTIONS) {
    if (!prompt.includes(s)) failures.push(`${dir}/Prompt.md: 缺少章节「${s}」`);
  }

  // 方法名必须能在 README 或 API 中找到
  const methods = new Set();
  for (const m of skill.matchAll(/`([a-z][a-z0-9_]{2,})`/g)) {
    const name = m[1];
    if (!name.includes("_")) continue;
    methods.add(name);
  }
  for (const name of methods) {
    if (!readme.includes(name) && !api.includes(name)) {
      failures.push(`${dir}/SKILL.md: 方法 ${name} 未在 README/API 中出现`);
    }
  }
}

if (failures.length > 0) {
  console.error(`❌ 视频短剧适配层校验失败（${failures.length} 项）`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log("✅ 视频短剧适配层校验通过（8 角色 × README/API/SKILL/Prompt）");
