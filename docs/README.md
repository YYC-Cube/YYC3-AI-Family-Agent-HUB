---
file: README.md
title: YYC3-AI-Family 文档总索引
description: YYC3 AI Family 工作区总索引 — 标规仓入口、真实目录结构、权威归属、历史索引废止说明与目录不变量
author: YYC3 Team <admin@0379.email>
version: v2.0.0
created: 2026-11-08
updated: 2026-11-23
status: stable
tags: [index, navigation, document, governance]
category: general
language: zh-CN
audience: developers,managers,stakeholders
complexity: basic
project: yyc3-ai-family-agent
scope: document-architecture
---

# YYC3-AI-Family 文档总索引(v2.0.0)

> **_YYC3-AI-FAmily-Agent-_**
> _亦师亦友亦伯乐，一言一语一协同_
> _拟人为本 · AI为核 · 纯粹为心_
> _万象归元于云枢 | 深栈智启新纪元_

---

## 核心理念

**五高架构**：高可用 | 高性能 | 高安全 | 高扩展 | 高智能
**五标体系**：标准化 | 规范化 | 自动化 | 可视化 | 智能化
**五化转型**：流程化 | 数字化 | 生态化 | 工具化 | 服务化
**五维评估**：时间维 | 空间维 | 属性维 | 事件维 | 关联维
**家魂五维**：陪伴记忆 | 心灵领地 | 性格光谱 | 家族事件 | 羁绊图谱

---

## 一、目录职责与权威归属

本目录是 YYC3-AI-Family 工作区根目录，汇集标准规范、原创设计、项目规划与交付资产。

**权威归属(SSOT)三分法** — 详见「YYC3-AI-Family-Agent/00-标规中心/01-总纲/IDX-000-总标规仓宪章-v2.0.0.md」：

| 分区 | 位置 | 权威内容 |
|---|---|---|
| **A 标定区** | YYC3-AI-Family-Agent/00-标规中心/ | 标准、标定、门禁、台账(唯一权威) |
| **B 域包区** | YYC3-AI-Family-Agent/ 其余目录 + 各 YYC3-AI-Family-Agent-*/ | 域包三件套、PACK、技能登记 |
| **C 索引区** | 本 README.md、ROADMAP.md、HUB 根 README | 导航与立项(不含标准) |

> **原则**：同一知识点只允许一个 A 区权威出处；本目录**不复制**标定内容，只做导航。

## 二、总标规仓入口(2026-11-23 新增)

**YYC3-AI-Family-Agent** 已定义为 **YYC3-AI-Family-Agent 总标规仓**，入口为：

| 入口 | 内容 |
|---|---|
| YYC3-AI-Family-Agent/00-标规中心/README.md | 标规中心总索引(六区职责与阶段状态) |
| YYC3-AI-Family-Agent/00-标规中心/01-总纲/IDX-000-总标规仓宪章-v2.0.0.md | 最高治理条文：SSOT、权威层级、不删除归档原则、P0-P4 阶段门 |
| YYC3-AI-Family-Agent/00-标规中心/01-总纲/IDX-001-文档规范与命名红线-v1.0.0.md | 文档体例与命名硬性规范 |
| YYC3-AI-Family-Agent/00-标规中心/01-总纲/IDX-002-门禁与体检规范-v1.0.0.md | 门禁 S1-S7 判据、豁免流程、CI 接入 |
| YYC3-AI-Family-Agent/00-标规中心/06-资产台账与治理/ | 资产台账、门禁体检报告、一致性差异清单 |

**门禁现状(2026-11-23 实测)**：总标规仓 1728 份 md / BLOCKER 2083；父 docs(排除本仓)1244 份 md / BLOCKER 1249。差距明细与处置顺序见「一致性差异清单-20261123.md」。

## 三、真实目录结构(2026-11-23 实测台账)

> 数据来源：YYC3-AI-Family-Agent/tools/asset-inventory.py(只读扫描)。完整台账见 00-标规中心/06-资产台账与治理/资产台账-父docs-20261123.md。

### 3.1 标规与治理

| 目录 | md | 体积 | 说明 |
|---|---|---|---|
| YYC3-AI-Family-Agent/ | 1728 | 23.0M | **总标规仓**(独立 git 仓, 外层 .gitignore 排除跟踪) |
| YYC3-AI-FAmily-Agent-文档架构-标规体系/ | 11 | 213.5K | 早期文档架构标规(历史参照; 权威标准以 A 标定区为准) |
| YYC3-AI-Family-DveOps/ | 12 | 508.8K | 工程与 DevOps 规范 |
| YYC3-落地完善-执行演进-总结文档-2026-11/ | 9 | 85.4K | 活文档归仓(项目自述/封装指南/三仓分析/对标总结/决策档) |

### 3.2 原创设计与核心规划

| 目录 | md | 体积 | 说明 |
|---|---|---|---|
| YYC3-AI-FAmily/ | 815 | 17.1M | 九阶段项目全周期文档(00 总览 → 09 智能演进) |
| YYC3-AI-FAmily-Agent-原创设计-核心规划/ | 248 | 5.2M | 交互/UI/架构原创设计(含沉浸交互、言启万象、语枢未来) |
| YYC3-AI-FAmily-Agent-模型架构-提示词体系/ | 81 | 462.3K | 提示词体系分层(架构规划/审计层等) |
| YYC3-AI-FAmily-Agent-项目核心-规划设计/ | 17 | 682.5K | 项目核心设计 |
| YYC3-AI-FAmily-Claw/ | 18 | 862.9K | NemoClaw 沙箱相关设计 |
| YYC3-AI-Family-Agent-九层五维-核心设计/ | 10 | 468.2K | 九层五维架构总纲 |
| YYC3-AI-Family-Agent-创世法典-人机协同/ | 17 | 367.9K | 人机协同法典 |
| YYC3-AI-Family-Agent-人机协同-文化总铭/ | 16 | 341.0K | 文化总铭 |

### 3.3 域包与四件套

| 目录 | md | 说明 |
|---|---|---|
| YYC3-AI-Family-Agent-智能外呼/ | 29 | 第九域包(五件套 + HANDOFF 衔接协议) |
| YYC3-Family-AI-Agents-MCP/ · -Plugin/ · -Skills/ · -Subagent/ | 各 2 | 四件套扩展(2026-11-21 落档) |
| YYC3-AI-Family-Agent-团队资产-集成智库/ | 1 | 集成智库(另含 12.8M 二进制资产) |

### 3.4 报告与衔接(根级文件)

| 文件 | 说明 |
|---|---|
| ROADMAP.md | 路线图与立项(命名双轨/音乐二期/NAS CD/LFS 治理/生产基址) |
| YYC3-AI-Family-Agent-HUB-终审报告-20261121.md | 终审判定与 U1-U14 |
| YYC3-AI-Family-Agent-HUB-衔接提示词-可视化主仓-20261118.md | 主仓衔接提示词 |
| YYC3-Family-AI-Agents-Extensions-四件套与四延展-总览-20261121.md | 四件套总览 |
| YYC3-两仓回到HUB-四条路径-20261121.md | 两仓归并路径 |
| YYC3-Agent-Core-来源核查记录-20261121.md | 来源核查 |
| YYC3-标杆域闭环模版-智能外呼-20261121.md | 标杆域闭环模版 |

## 四、历史索引废止说明(2026-11-23)

v1.0.0 的本 README 曾索引 **11 份文档** 与 **3 个子目录**，经全量核查**均不存在于本工作区**。为保留审计痕迹，逐条列出而不删除记录：

| 原索引项 | 核查结论 |
|---|---|
| YYC3-AI-Education-Center.md | 未找到(HUB 4 层深 + 两个外部仓 4 层深) |
| YYC3-AI-FAmily-Agent-三省六部制协作架构.md | 未找到 |
| YYC3-AI-FAmily-Agent-人从众瞾众从人.md | 未找到 |
| YYC3-AI-FAmily-Agent-设计架构-核心差异.md | **已迁移** → YYC3-落地完善-执行演进-总结文档-2026-11/ 同名文件 |
| YYC3-AI-FAmily-π-Mac-桌面App-封装落地.md | 未找到 |
| YYC3-AI-插拔式可移动系统.md | 未找到 |
| YYC3-AI-智能自治全系统.md | 未找到 |
| YYC3-AI-独立自治可插拔系统.md | 未找到 |
| YYC3-AI-自治系统-总结报告-02.md | 未找到 |
| YYC3-Intelligence-Platform.md | 未找到 |
| YYC3-云枢多维-开发文档.md | 未找到 |
| YYC3-AI-FAmily-Agent-设计规划-部署指导/ | 目录不存在 |
| YYC3-AI-FAmily-Docs/ | 目录不存在(内容已并入各域包) |
| YYC3-团队通用-标规文档/ | 目录不存在 |

**检索范围声明**：HUB 仓 4 层深(排除 node_modules) + /Users/yanyu/YYC-Cube/personal/YYC3-AI-FAmily-Agent + /Users/yanyu/YYC-Cube/personal/YYC3-Family-AI-Agents 各 4 层深。若上述文档确在更深处或他处，请提供路径，本表按事实回填——**不做推断补全**。

## 五、目录不变量

1. 新增/修改文档须含标准 YAML 标头(file/title/description/author/version/created/updated/status/tags/category/language)。
2. 品牌统一写作 YYC3；路径与代码标识使用 ASCII YYC3。FAmily 为历史笔误，新路径禁用。
3. field「file」与磁盘文件名一致；「title」与 H1 一致。
4. 日期字段用 YYYY-MM-DD；项目基准期 2026-11。
5. tags 必须为**单条**合法 YAML 序列(禁止 tags: [a],[b] 写法)。
6. 引用一律相对路径；失效引用视为门禁 BLOCKER。
7. 本索引只做导航，**不复制**标定内容；标准以 YYC3-AI-Family-Agent/00-标规中心/ 为准。

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
|---|---|---|---|
| v2.0.0 | 2026-11-23 | 重写为实测索引：新增总标规仓入口与 SSOT 三分法；修正 14 条死链；以历史索引废止说明替代失效清单；补全真实目录结构 | YYC3 Team |
| v1.0.0 | 2026-11-08 | 新建目录索引，纳入文档清单与目录不变量 | YYC3 Team |

---

<p align="center">
  🌹 <b>YYC3-AI-FAmily-Agent-</b>（YanYuCloudCube™ · 永久开源）<br>
  人从众曌众从人 · 亦师亦友亦伯乐<br>
  <i>拟人为本 · AI为核 · 纯粹为心</i><br>
  言启象限 | 语枢未来 · 万象归元于云枢 | 深栈智启新纪元<br>
  <sub>© 2026 YanYuCloudCube™（YYC3）· <a href="mailto:admin@0379.email">admin@0379.email</a> · <a href="https://matrix.yyc3.top">matrix.yyc3.top</a></sub>
</p>
