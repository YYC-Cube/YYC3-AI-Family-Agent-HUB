---
file: YYC3-Agent-Core-来源核查记录-20261121.md
title: yyc3-agent-core 来源核查记录（GitHub Fork-and-Own 基线）
description: 对 /Users/yanyu/YANYUCLOUDCUBE/yyc3-agent-core 的来源/时间/提交记录/上游/与六仓关系/安全告警定性的完整核查，回答"这个目录从哪来"的问题
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: stable
tags: [核查, yyc3-agent-core, Octop, Fork-and-Own, 供应链]
category: audit-record
language: zh-CN
---

# yyc3-agent-core 来源核查记录

> 触发:终审时 Mimosa 跨目录扫描命中该仓 12 项告警,用户问"这个目录从哪来,我没有概念"。
> 方法:git 史 + README/NOTICE + 目录结构 + 与六仓矩阵比对,全程只读。

---

## 一、一句话答案

**它是 2026-10-10 你自己做的一次「Fork-and-Own」引入**:把腾讯云开源的
**Octop 四个伴随包**(harness / memory / gateway / browser)整体 fork 进
`github.com/YYC-Cube/YYC3-Agent-Core`,改发行名为 `yyc3-*`、保留内部模块名 `octop_*`,
作为 **Python 侧 Agent 内核栈**的候选底座。**fork 之后零后续提交**(42 天未动)。

---

## 二、硬事实(git 可查)

| 项 | 值 |
|---|---|
| 路径 | `/Users/yanyu/YANYUCLOUDCUBE/yyc3-agent-core`(与曌·中枢**同级**,不在其内) |
| remote | `git@github.com:YYC-Cube/YYC3-Agent-Core.git` |
| **全部提交** | **仅 1 条**:`98b9802` · **2026-10-10** · YYC-Cube · `feat: Fork-and-Own baseline of Octop four companion packages` |
| 分支/状态 | `main` · 工作区干净 · 无未提交改动 |
| 许可证 | MIT(上游),原始版权见 `NOTICE.md` 与各包 `LICENSE` |
| 工作区工具 | `uv` workspace 根(virtual manifest) |

---

## 三、四个包是什么

| 包 | 发行名 | 上游基线 | 职责 |
|---|---|---|---|
| `packages/harness` | `yyc3-harness` | octop-harness 1.0.2 | Agent harness(**deepagents + langchain 1.x + langgraph**) |
| `packages/memory` | `yyc3-memory` | octop-memory 1.0.1 | **分层记忆 / FTS 检索 / 多后端**(核心零依赖) ← 告警所在 |
| `packages/gateway` | `yyc3-gateway` | octop-gateway 1.0.1 | **8 平台 IM 桥接**(飞书/钉钉/Discord/企微/Telegram/QQ/MQTT/WS) |
| `packages/browser` | `yyc3-browser` | octop-browser 1.0.0 | CDP 浏览器自动化(profile 登录持久化) |

### Fork-and-Own 四原则(仓内 README 原文)

1. **发行名切换**:PyPI 名统一 `yyc3-*`,包间依赖同步改指;
2. **内部模块名不变**:`octop_harness`/`octop_memory`/… 保持上游名,**保证 import 源码级兼容**;
3. **独立演进**:与上游 TencentCloud/octop-* 无 remote、无同步义务;
4. **归属合规**:MIT,原始版权见 NOTICE。

---

## 四、为什么它长得"不像我们的命名"

三条原因叠加:
1. **模块名是上游的**(`octop_memory`)——这是原则 2 的刻意保留,不是走样;
2. **只有 1 个 commit**——是"基线快照"而非演进仓,所以没有我们惯常的多阶段 commit 痕迹;
3. **不在六仓矩阵里**——它是**并行的第三条技术线**(见下),此前未纳入矩阵。

---

## 五、与六仓矩阵的关系(重要)

```
技术线 A(TS,node):YYC3-AI-FAmily-Agent(五支柱内核)  ── 已生产就绪(npm 2.56/门禁 388)
技术线 B(Python,Flask):YYC3-Family-AI-Agents(1+8 家臣)── 运行中(evals/MCP/记忆)
技术线 C(Python,uv 包):yyc3-agent-core(Octop 四包)   ── 本次核查对象:基线态,未接入 ← 第三条线
```

| 包 | 与我们已有能力的重叠 | 独立价值 |
|---|---|---|
| `harness` | 部分重叠(TS 五支柱的编排/门禁) | **langgraph 生态兼容**(Python 图编排) |
| `memory` | 重叠(Python 仓有 memory 模块) | **零依赖 + FTS + 多后端**,可独立复用 |
| `gateway` | **不重叠** | **8 平台 IM 桥接**——我们没有的能力 |
| `browser` | 不重叠 | CDP 持久化登录——自动化采集 |

**结论**:它是"能力补齐型"引入,最大增量是 **gateway(8 IM)与 browser(CDP)**,
其余两包与既有能力重叠。**未接入任何运行时** → 目前是"备件库"。

---

## 六、12 项安全告警的定性(补充说明)

终审报告 §六 已定性为误报,此处补**上游维度**的原因:
`sqlite.py` 是 **upstream octop-memory 1.0.1 的代码**,其写法(常量 f-string 拼 PRAGMA、
namespace 经 `re.sub(r"[^a-z0-9_]","_",...)` 白名单化)是**上游既定风格**,
且 `AKIAIOSFODNN7EXAMPLE` 是 **AWS 官方文档示例密钥**(在 `tests/`)。

| 项 | 结论 | 处置建议 |
|---|---|---|
| 11 项 SQL 注入 | **误报**(常量/白名单化) | 该仓加 `# noqa` + 一行注释说明;或在扫描器加白名单规则 |
| 1 项硬编码凭据 | **误报**(AWS 示例密钥,test 内) | 同上 |

> 归属:Fork-and-Own 仓的上游代码,改进应由该仓自行做(可向上游提 PR);
> **本仓(曌·中枢/HUB)不越界修改**。

---

## 七、三条处置建议(附理由+决策建议)

| # | 建议 | 理由 | 决策建议 |
|---|---|---|---|
| 1 | **三选一定位**(保留备件 / 接入 E5b / 归档) | 42 天未动 = 事实上的"沉没仓";不定位则每次扫描都打扰 | **建议:先归档式保留**(README 顶部加"状态:基线备件,未接入"),等 E5b/IM 需求出现再启用 |
| 2 | 把 `gateway`/`browser` 纳入能力盘点 | 这两包是唯一不重叠的增量(8 IM + CDP);若 DSH/HUB 需要 IM 触达,现成可用 | 建议写进六仓矩阵的"备件"行,标"可用未接入" |
| 3 | 该仓加 noqa 降噪 | 12 项误报会淹没真实高危 | 建议交该仓会话(1 次 commit),本仓不改 |

---

## 八、与"智能外呼"域包的关联(顺带发现)

HUB 的第九域包 `intelligent-calling`(智能外呼)有配套运行时仓
`YYC3-AI-Intelligent-Calling`,其 HANDOFF.md 声明九环落点——
**外呼场景天然需要 `gateway` 的 IM 桥接与 `harness` 的编排**。
若外呼域要落地,`yyc3-agent-core` 的 `gateway` 是现成候选(评估项,非结论)。

---

**© 2025-2026 言语(河南)智能科技有限公司 · YFPL-1.0(本文档轨二 CC BY 4.0)**
