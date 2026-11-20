---
file: README.md
title: YYC³ Plugin 专项 · 打包分发层
description: Agent 延展四件套之 Plugin——skills+hooks+subagents+MCP 的打包载体、marketplace 机制、供应链治理与 YYC³ 分发路线
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [Plugin, marketplace, 四件套, 分发, 供应链安全]
category: agent-extension
language: zh-CN
---

# YYC³-Family-AI-Agents-Plugin · 打包分发层

> **在四件套中的位置**:`Plugin` = 把 Skills + Hooks + Subagents + MCP 配置**打成一个包**,
> 一次安装、跨仓复用。它是**分发形态**,不是新能力——包里装的仍是前三件套。
> 判定触发点:第二个仓需要同一套配置时,就该打包。

---

## 一、定义与解剖

一个插件 = 一个目录,含:

```text
<plugin-name>/
├── .zcode-plugin/plugin.json     # 或 .claude-plugin/plugin.json — 清单
├── skills/<skill>/SKILL.md        # 技能(可多个)
├── agents/<agent>.md              # 子智能体定义(可选)
├── hooks/hooks.json               # 事件钩子(可选;高危面)
└── .mcp.json                       # MCP server 配置(可选)
```

分发两条路:
1. **marketplace**(`/plugin marketplace add <repo>`):类包管理器,发现+版本化;
2. **本地目录安装**:零网络,适合团队内部。

---

## 二、行业基线(2026-11 检索)

| 指标 | 数据 | 含义 |
|---|---|---|
| ZCode 官方插件缓存 | **25 插件 / 251 SKILL.md** | 生态已成规模 |
| VS Code 1.137(2026-10) | **Agent Host**:agent 插件独立于普通扩展,Dev Containers 隔离运行 | "agent 即插件"被平台建制化 |
| Claude 插件机制 | 类包管理器:marketplace add → install | 替代手工拷 ZIP |
| 社区市场 | claudeskillsmarket.com(中小企业/代理机构);部分市场**8 点安全扫描** | 治理成为卖点 |
| **供应链风险** | 插件可捆绑**任意 hooks 与 shell 访问**;未审插件 = 任意代码执行 | 安装前必审 |
| 治理三律 | ①`settings.json` pin 版本 ②更新如依赖审查 ③不用即禁用(防上下文膨胀) | 官方建议 |

---

## 三、YYC³ 落地现状

| 项 | 现状 |
|---|---|
| 打包能力 | TS 仓 **B4 `gen-plugin`** 自包含插件(本地目录装)✅ |
| 金包 | `assets/packs/family-core-1.0.0.skill`(确定性 ZIP + digest 例行公示)✅ |
| 域包 Skill 包 | 八域 `dist/yyc3-*.zip`(21 条目/包,域卡随包)✅ ——**尚未入 marketplace** |
| 回灌技能 | `dist/backfilled/` 129 条 ✅ ——待入册 |
| 待办 | **U5**:域包+回灌包入 marketplace(待触发测试后) |

**结论**:打包器齐、包也产了,**缺的是"入册+公示"这一步**——分发不是技术问题,是登记问题。

---

## 四、供应链安全(插件是高危形态)

插件能携带 hooks → **hooks 能执行任意 shell** → 装插件 ≈ 授予代码执行权。
必过清单:

1. **来源**:官方 / 自建 / 已审计第三方;陌生插件先 `git clone` 读 `hooks/` 与 `scripts/`;
2. **pin 版本**:`settings.json` 固定版本号,不用 `@latest`;
3. **审查更新**:更新视为新依赖(读 diff,尤其 hooks 与 MCP 命令);
4. **最小启用**:不用的插件禁用(既减攻击面又省上下文);
5. **hooks 白名单**:只允许声明过的命令前缀;禁 `curl|bash`、禁网络外联;
6. **密钥**:插件配置只写占位;真值在 `~/.yyc3-keybackup`(600)。

> YYC³ 自身经验:Mimosa 的 PreToolUse 拦截(拒 `git add -A` 漂移、拒 Bash 写源码)
> 就是**确定性护栏的正确用法**——护栏放 hook,不放提示词。

---

## 五、验收清单

```bash
# 1. 清单合规
cat <plugin>/.zcode-plugin/plugin.json | python3 -m json.tool | head -10

# 2. 包内容审查(装前必做)
find <plugin> -name "hooks.json" -o -name "*.sh" -o -name "*.mjs" | head
grep -rn "curl\|wget\|eval\|base64 -d" <plugin>/hooks/ 2>/dev/null | head

# 3. 零真实密钥
grep -rEn "(sk-[A-Za-z0-9]{16,}|api[_-]?key\s*[:=]\s*[\"'][^\"']{16,})" <plugin> 2>/dev/null | head

# 4. 安装后可见
#    /plugin list  → 出现该插件;skills 列表出现其 SKILL

# 5. 卸载干净
#    禁用后确认注入列表消失(上下文回落)
```

---

## 六、与另三件套边界

| 需求 | 选哪个 |
|---|---|
| 单个技能给一个仓用 | Skills(不打包) |
| 一套(skill+hook+agent+mcp)跨仓复用 | **Plugin** |
| 只分发 MCP 配置 | 直接给 mcpServers 片段(不必打包) |
| 内部试点 | 本地目录安装(不走 marketplace) |

---

## 七、下一步(附理由+决策建议)

| # | 动作 | 理由 | 决策建议 |
|---|---|---|---|
| 1 | **入册 marketplace(U5)** | 包已产好,只差登记;垂直行业包在市场稀缺 | **建议做**:先入 `.zcode-plugin` 清单 + 一个内部 marketplace 仓,七个域包一次入册 |
| 2 | 插件 manifest 统一模板 | 各仓打包口径不一(TS/HUB/曌·中枢) | 建议由 HUB 出模板,三仓共用 |
| 3 | hooks 审查脚本 | 装第三方插件时无自动化审查 | 建议写 `tools/audit-plugin.py`(参考 Mimosa 拦截规则) |

---

**配套**:[PROMPT.md](./PROMPT.md)(插件打包 Preset,P60)· TS 仓 `gen-plugin` / `pack-plugin.mjs`
**© 2025-2026 言语(河南)智能科技有限公司 · YFPL-1.0(本文档轨二 CC BY 4.0)**
