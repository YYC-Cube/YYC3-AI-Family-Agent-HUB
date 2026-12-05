---
file: YYC3-Family-AI-Agents-Extensions-四件套与四延展-总览-20261121.md
title: YYC³ Agent 延展范式总览 · 四件套 + 四延展（2026-11-21 终审）
description: Skills/Plugin/MCP/Subagent 四件套与 RAG/Function Calling/Hook/Agent Team 四延展的完整矩阵、判定树、七触发点、上下文成本纪律与 YYC³ 全资产映射
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [四件套, 四延展, 判定树, Agent延展, 终审, 可视化主仓]
category: agent-extension
language: zh-CN
---

# YYC³ Agent 延展范式总览 · 四件套 + 四延展

> 主项目:HUB(可视化主仓 · Agent 研发/孕育/孵化/训练/学习/成长之家)
> 核心:**人从众瞾众从人** × 8 Agent 拟人化 × 五维基座
> 模型:deepseek-v4-pro · 工具:DSH Desktop

---

## 一、一张图:八范式各插在 agentic loop 的哪一格

```text
                    ┌──────────────── Agentic Loop ────────────────┐
                    │                                              │
   ① 指令装配 ──────▶│  系统提示 + 上下文                            │
   [Skills]         │  · Skills      : 教"怎么做、何时用"(知识)    │
   [RAG]            │  · RAG         : 注入事实(检索式知识)         │
                    │                                              │
   ② 工具调用 ──────▶│  选工具 + 传参                                │
   [MCP]            │  · MCP         : 跨系统能力(标准协议)         │
   [Function Call]  │  · FC          : 轻量函数(无协议,直注册)     │
                    │                                              │
   ③ 子任务委派 ────▶│  拆解 + 隔离执行                              │
   [Subagent]       │  · Subagent    : 独立上下文,只回摘要         │
   [Agent Team]     │  · Team        : p2p 协商(实验性)             │
                    │                                              │
   ④ 运行时护栏 ────▶│  确定性拦截/注入                              │
   [Hook]           │  · Hook        : PreToolUse 等,唯一强制机制   │
                    │                                              │
   ⑤ 分发打包 ──────▶│  跨仓复用                                     │
   [Plugin]         │  · Plugin      : skills+hooks+agents+mcp      │
                    └──────────────────────────────────────────────┘
```

**一句话记忆**:**Skill 给知识,RAG 给事实;MCP 给跨系统能力,FC 给原子函数;
Subagent 给隔离,Team 给协商;Hook 给强制,Plugin 给分发。**

---

## 二、八范式对照矩阵

| # | 范式 | 类别 | 解决什么 | 判定信号 | 成本 | YYC³ 现状 |
|---|---|---|---|---|---|---|
| 1 | **Skills** | 四件套 | 教"怎么做/何时用" | 同一 prompt 写第二遍 | 上下文(渐进披露) | ✅ 129+3 登记 / 8 域包 / 16 件已装 |
| 2 | **MCP** | 四件套 | 连外部系统 | 缺数据库/浏览器/API | 工具描述占上下文 | 🟡 server 已实装,**协议版本不兼容(U10)** |
| 3 | **Plugin** | 四件套 | 一套配置跨仓分发 | 第二个仓要同样配置 | 供应链风险 | 🟡 打包器 ✅,未入册(U5) |
| 4 | **Subagent** | 四件套 | 隔离上下文执行 | 读 5+ 文件/侧任务淹主线 | 多一轮调用 | 🟡 8 家人已注册,**无统一契约** |
| 5 | **RAG** | 四延展 | 注入私有事实 | 事实类问答/引用溯源 | 检索延迟+索引维护 | 🟡 embed n2:8002 ✅,**rerank 缺位(U2)** |
| 6 | **Function Calling** | 四延展 | 单原子函数 | 无状态/低延迟/单步 | 几乎为零 | ✅ 模型原生 |
| 7 | **Hook** | 四延展 | 确定性护栏 | 必须"一定发生/一定拦" | 维护成本 | 🟡 Mimosa 已在用,**未形成规范** |
| 8 | **Agent Team** | 四延展 | 子任务间协商 | 子任务需互相商量 | **多 agent 成本 ~2 倍,收益 +2pp** | ⬜ 明确列为 P2 观察项 |

---

## 三、判定树(按序回答,第一个"是"即答案)

```text
Q1 必须"一定发生/一定被拦",不能靠模型自觉?           → Hook
Q2 需要外部系统的实时数据/操作(DB/浏览器/API)?        → MCP
Q3 只需一个原子函数、无状态、低延迟?                   → Function Calling
Q4 需要私有文档里的事实,且要能引用出处?               → RAG
Q5 这个子任务会读 5+ 文件,或中间过程会淹没主线?        → Subagent
Q6 Q5 的多个子任务之间需要互相商量/辩论?               → Agent Team(实验性)
Q7 是"怎么做"的知识/流程,会被反复用到?                → Skills
Q8 以上都不是,但第二个仓需要同一套配置?               → Plugin
```

**反序提醒**:先问 Q1-Q2(强制与外部),再问 Q5(隔离),最后才是 Q7(知识)。
**最常见的错误是先写 Skill,而其实该用 Hook**(建议性 vs 强制性)。

---

## 四、七个触发点(增量构建 · 官方决策图)

| # | 触发条件 | 该做什么 | 不要做什么 |
|---|---|---|---|
| 1 | 同一约定被纠正**两次** | 写入 CLAUDE.md / 常驻上下文 | 不要写进 Skill(太重) |
| 2 | 同一 prompt **反复使用** | 沉淀为 Skill | 不要每次手贴 |
| 3 | 侧任务**淹没上下文** | 拆 Subagent | 不要硬塞主线 |
| 4 | Subagent 之间**要对话** | 升 Agent Team(谨慎) | 不要默认上 Team |
| 5 | 缺**外部数据/操作** | 接 MCP(或 FC) | 不要伪造数据 |
| 6 | 某事**必须自动发生** | 写 Hook | 不要只写提示词 |
| 7 | **第二个仓**需要同样配置 | 打 Plugin | 不要复制粘贴配置 |

---

## 五、上下文成本纪律(硬指标)

| 项 | 上限 | 依据 |
|---|---|---|
| 常驻上下文(CLAUDE.md 类) | **< 200 行** | 每条会话都加载 |
| 单个 SKILL.md | **< 500 行**,超出渐进披露 | 官方实践 |
| MCP servers | **≤ 10 / 项目** | 工具描述吃上下文 |
| 工具总数 | **~80** | 过载是最常见失败模式之一 |
| 子 Agent 返回 | **≤ 主线单条消息 1/3** | 超长=没做摘要 |
| 长任务 | 分段 + `/compact`;换话题 `/clear` | 78% 多步失败源于上下文衰变 |
| 复合精度 | 每步 ≥95%(10 步仍有 60%) | 85%×10 步 = 20% |

---

## 六、安全底线(八范式通用)

| 风险 | 铁律 |
|---|---|
| Hook / Plugin = 任意代码执行 | 只装已审来源;hooks 白名单;禁 `curl\|bash` |
| **42%** 公开 MCP server 有命令注入 | 装前读源码;参数化;最小权限 |
| 提示词级边界可被绕过 | **边界放基础设施**(L0-L3 + Hook),不放提示词 |
| 密钥 | 真值只存 `~/.yyc3-keybackup`(600);配置只写占位 |
| 未上线模型名 | 以 `~/models/YYC3-OPS/00-YYC3-终极台账.md` §2 为准 |

---

## 七、YYC³ 全资产 × 八范式映射

| 资产 | 已就绪范式 | 缺口 |
|---|---|---|
| 八域包(电商/营销/知识/短剧/医疗/餐饮/教育/音乐) | Skill 包 ✅ | 入 marketplace(U5) |
| 登记层 129+3 | 回灌包 ✅ | 入册 + 与 MCP 工具面对齐 |
| TS 内核(family-server 45 技能) | MCP ✅ / npm ✅ / Plugin ✅ | **U10 协议版本** |
| Python 运行时(1+8 家臣) | Subagent 原型 ✅ / docker ✅ | 统一 Subagent 契约 |
| HUB(可视化主仓) | 桌面宿主 ✅ / 业务空间 ✅ | Phase 2 记忆 / 孕育向导 |
| 8 家人人格 | Subagent 人格源 ✅ | 三处定义统一 |
| 嵌入 n2:8002 | RAG ✅ | **rerank 缺位(U2)** |
| Mimosa 拦截规则 | Hook 实践 ✅ | 沉淀为 Hook 规范 |

---

## 八、下一步(附理由+决策建议)

| # | 动作 | 理由 | 决策建议 |
|---|---|---|---|
| 1 | **修 U10(MCP 协议版本)** | 四件套里唯一"实装但连不上"的;不修则 MCP 通道全废 | **建议立即修**(TS 会话:降 protocolVersion + 发 2.57.0) |
| 2 | **出 Subagent 统一契约** | 三仓各自定义 8 家人,无契约则"孕育"无标准 | 建议本专项先出 `CONTRACT.md`,再回填三仓 |
| 3 | **域包+回灌入 marketplace** | 包已产好,只差登记;垂直行业 skill 在市场稀缺 | 建议随 Plugin 专项做(内部 marketplace 先行) |
| 4 | **Hook 规范沉淀** | Mimosa 的拦截(拒 `git add -A`/拒 Bash 写源码)是现成最佳实践,但散在记忆里 | 建议写成 `HOOK-POLICY.md` 并入 Plugin 模板 |
| 5 | rerank 拉起 / Agent Team | RAG 精排降级;Team 成本 2 倍收益 +2pp | rerank 待授权;Team 明确 P2 观察 |
| 6 | **HUB 内置四件套入口页** | 四支已文档化,但用户在 HUB 里看不到 | 建议业务空间增一级"延展"入口(纯前端,半天) |

---

## 九、权威源指针

| 主题 | 位置 |
|---|---|
| Skills 专项 | `docs/YYC3-Family-AI-Agents-Skills/`(README + P40) |
| MCP 专项 | `docs/YYC3-Family-AI-Agents-MCP/`(README + P50) |
| Plugin 专项 | `docs/YYC3-Family-AI-Agents-Plugin/`(README + P60) |
| Subagent 专项 | `docs/YYC3-Family-AI-Agents-Subagent/`(README + P70) |
| 万有基座 Preset(P00/P10/P20/P30) | `docs/YYC3-AI-Family-Agent-HUB-衔接提示词-可视化主仓-20261118.md` §四 |
| 全端台账 / 数据库台账 | `~/models/YYC3-OPS/00-YYC3-终极台账.md` / `~/models/OPS/docs/YYC3-数据库-执行记录/26-…` |
| 域包与登记技能封装指南(三线/九形态) | 曌·中枢 `docs/YYC3-落地完善-执行演进-总结文档-2026-11/` |

---

**© 2025-2026 言语(河南)智能科技有限公司 · YFPL-1.0(本文档轨二 CC BY 4.0)**
**人从众瞾众从人 · 亦师亦友亦伯乐 · 一言一语一协同**
