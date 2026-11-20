---
file: README.md
title: YYC³ Skills 专项 · 能力知识层
description: Agent 延展四件套之 Skills——SKILL.md 开放标准的定义、适用边界、行业数据、YYC³ 落地现状与验收纪律；配套 PROMPT.md 供 DSH Desktop 驱动
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [Skills, SKILL.md, 四件套, Agent延展, 可视化主仓]
category: agent-extension
language: zh-CN
---

# YYC³-Family-AI-Agents-Skills · 能力知识层

> **在四件套中的位置**:`Skills` = 教 Agent「**怎么用、何时用**」的知识层。
> 与 MCP(能力接入)、Plugin(打包分发)、Subagent(隔离执行)并列,插在 agentic loop 的
> **指令装配位**——它加的是**知识**,不是权限。
> 主项目:HUB 可视化主仓 · 模型:deepseek-v4-pro · 工具:DSH Desktop

---

## 一、定义与判定标准

**Skills** 是一个目录 + 一份 `SKILL.md`(frontmatter `name`+`description` + 正文),
按 **AgentSkills 开放标准**(agentskills.io)编写,可跨 ZCode / Claude / OpenClaw 运行。
结构:`SKILL.md` + `references/` + `scripts/` + `assets/`,**渐进披露**(首屏只读 frontmatter 与首段)。

**一句话判定**:同一段提示词你写第二遍时,它就该成为 Skill;需要"怎么做"的知识时用 Skill,
需要"能不能做"的能力时用 MCP。

---

## 二、行业基线(2026-11 检索)

| 指标 | 数据 | 含义 |
|---|---|---|
| SKILL.md 标准化 | 已成为跨平台开放标准(agentskills.io) | 一份技能文件通吃主流宿主 |
| anthropics/skills | **195,182 stars** / 19 技能+spec+template | 官方示范体量 |
| 社区市场 | skillsmp.com 宣称 **80,000+**;awesome-agent-skills 37,206 stars | 供给爆炸 |
| 内容长度 | **SKILL.md < 500 行**,超出须渐进披露 | 上下文预算纪律 |
| 触发约定 | description 要 "pushy"(触发信号前置) | 决定能否被自动命中 |
| 副作用技能 | 须 `disable-model-invocation: true` | 防模型误触发有副作用的技能 |
| 垂直供给 | 市场以开发向为主,**行业 skill 稀缺** | 我们的差异化空位(八域包) |

---

## 三、YYC³ 落地现状(实测)

| 资产 | 位置 | 状态 |
|---|---|---|
| 登记层 129+3 条 | 曌·中枢 `yyc3-skills-library/`(`yyc3-skill/v1` 五节) | ✅ 三方对账零失源 |
| 回灌 AgentSkills 包 | `dist/backfilled/` 129 条 | ✅ 5 条已装 |
| 八域包 Skill 包 | `dist/yyc3-{ecommerce-ops,…}.zip` | ✅ 七包 + 音乐包 |
| 已实装技能 | `~/.zcode/skills/` | ✅ 16 件(9 成员视图 + 5 域包 + 5 回灌) |
| 触发验证 | 11-16 真机:B1 六字触发 PASS(十项域纪律涌现,六项逐字) | ✅ 证据在档 |
| 打包器 | 曌·中枢 `tools/pack-domain.py` / `backfill-skills.py` | ✅ |

**七触发点对齐**(官方决策图):"同一 prompt 反复用" → Skill。
我们的实践:B1 验证的"餐饮域包一次装、任意会话可用"即此模式的规模化。

---

## 四、边界与红线(违反即回退)

1. **Skills 只加知识,不加权限**——权限在 PACK `role_mapping`(L0-L3)与基础设施层,
   Skill 里写"我有权执行"无效;
2. **人格单一事实源**——域包内 `Prompt.md` 是人格局部的视图;Skill 包内的 Prompt 拷贝
   **不得反向修改**,修订回源域包;
3. **不造私有格式**——目录结构/frontmatter 全按 AgentSkills 开放标准,私有格式是分发毒药;
4. **计数附命令**——任何"XX 个技能/角色"声明必须附可复跑命令;
5. **副作用技能必须声明**——写文件/调 API 类 skill 必加 `disable-model-invocation: true`
   或显式触发词,防模型自动运行。

---

## 五、验收清单(新增/修改 Skill 必跑)

```bash
# 1. 结构合规:name 与目录名一致、description 触发信号前置
head -5 ~/.zcode/skills/<name>/SKILL.md

# 2. 长度纪律:< 500 行
wc -l ~/.zcode/skills/<name>/SKILL.md

# 3. 真机触发:新会话说触发词,看是否主动调用(不手点)
#    判定:系统注入列表出现 + 模型主动 invoke

# 4. 纪律涌现:域包类 Skill 跑该域红线诱惑题,须拦截
python3 <曌·中枢>/tools/persona-regression.py   # 56 例,阈值 ≥95%

# 5. 计数对账:声明数与实装数一致
ls ~/.zcode/skills/ | grep -c '^yyc3-'
```

---

## 六、与另三件套的边界(易混点)

| 你的需求 | 选哪个 | 理由 |
|---|---|---|
| 教 Agent 一套工作流/规范 | **Skills** | 知识层,上下文内装配 |
| 接数据库/Slack/浏览器 | MCP | 能力层,外部系统 |
| 同一套配置给第二个仓用 | Plugin | Skills+Hooks+Subagent+MCP 打包 |
| 读 5+ 文件/并行子任务 | Subagent | 隔离上下文,只回摘要 |
| 必须确定性拦截某动作 | **Hook**(延展) | 唯一强制机制,非 Skill |
| 注入私有事实知识 | **RAG**(延展) | 检索式事实供给 |

---

## 七、下一步(附理由+决策建议)

| # | 动作 | 理由 | 决策建议 |
|---|---|---|---|
| 1 | 回灌 129 条入 marketplace | 垂直行业 skill 在市场稀缺,已产包只差入册 | 建议随 Plugin 专项一并做 |
| 2 | 八域包全部装本机 | 现装 3/8,用户试用面窄 | 建议一次装齐(一条循环命令) |
| 3 | SKILL.md 长度普查 | 部分域包 USAGE 合并后可能超 500 行 | 建议纳入打包器自检 |

---

**配套**:[PROMPT.md](./PROMPT.md)(Skill 作者 Preset,P40)· HUB 衔接提示词 §四
**© 2025-2026 言语(河南)智能科技有限公司 · YFPL-1.0 三轨(本文档轨二 CC BY 4.0)**
