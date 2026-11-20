---
file: README.md
title: YYC3-Family-AI-Agents-Plugin · 打包分发层教科书
description: Agent 延展四件套之 Plugin 全链路教科书——插件解剖、marketplace 机制、供应链三律、对标提示词工程 03/05/13 系列与五维贯标
author: YYC3 Team <admin@0379.email>
version: v2.0.0
created: 2026-11-21
updated: 2026-11-21
status: stable
tags: [Plugin, marketplace, 四件套, 教科书, 供应链]
category: guide
language: zh-CN
audience: developers, managers
complexity: intermediate
project: yyc3-ai-family-agent
scope: engineering
---

<!--
  ============================================================
  YYC3-AI-FAmily-Agent- — 人从众曌众从人
  亦师亦友亦伯乐 · 一言一语一协同
  拟人为本，AI为核，纯粹为心
  ============================================================
  Document: YYC3-Family-AI-Agents-Plugin · 打包分发层教科书
  Version : v2.0.0
  Contact : admin@0379.email
  Homepage: https://matrix.yyc3.top
  ============================================================
-->

# YYC3-Family-AI-Agents-Plugin · 打包分发层教科书

> **_YYC3-AI-FAmily-Agent-_**（人从众曌众从人 · 永久开源）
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

## 📋 目录

- [〇、定位与体系对齐](#〇定位与体系对齐)
- [一、定义与解剖](#一定义与解剖)
- [二、行业基线（2026-11）](#二行业基线2026-11)
- [三、五维贯标](#三五维贯标)
- [四、供应链三律（插件是高危形态）](#四供应链三律)
- [五、全链路闭环](#五全链路闭环)
- [六、验收清单](#六验收清单)
- [七、变更历史](#七变更历史)

---

## 〇、定位与体系对齐

**Plugin 在四件套中的位置**：把 Skills + Hooks + Subagents + MCP 配置**打成一个包**，
一次安装、跨仓复用。**是分发形态，不是新能力**——包里装的仍是前三件套。
判定触发：**第二个仓需要同一套配置时**。

**与提示词工程（00-14）对齐**：

| 本专项环节 | 对齐卷 | 取用内容 |
|---|---|---|
| 打包工程 | **03-开发工程** | 构建/发布工程化 |
| 分发合规 | **05-安全合规** | hooks 审查/密钥/供应链 |
| 样例库 | **13-企业蓝图-代码示例** | 可分发产物的形态范例 |
| 生态定位 | **00-模版总览 · 08-工具平台** | marketplace/工具平台矩阵 |

**上位规范**：`../YYC3-AI-Family-Agent-文档架构-标规体系/`（本 README 按其标头唯一标准撰写）。

---

## 一、定义与解剖

一个插件 = 一个目录：

```text
<plugin-name>/
├── .zcode-plugin/plugin.json   # 或 .claude-plugin/ — 清单(name/version/许可/宿主版本)
├── skills/<skill>/SKILL.md     # 技能(可多个)
├── agents/<agent>.md           # 子智能体定义(可选)
├── hooks/hooks.json            # 事件钩子(可选;**高危面**)
└── .mcp.json                   # MCP server 配置(可选)
```

分发两路：**marketplace**(`/plugin marketplace add <repo>`,类包管理器)｜**本地目录**(零网络,团队内部)。

---

## 二、行业基线（2026-11）

| 指标 | 数据 | 含义 |
|---|---|---|
| ZCode 官方插件缓存 | **25 插件 / 251 SKILL.md** | 生态已成规模 |
| VS Code 1.137(2026-10) | **Agent Host**:agent 插件独立于普通扩展,Dev Containers 隔离 | "agent 即插件"被平台建制化 |
| Claude 插件 | 类包管理器:marketplace add → install | 替代手工拷 ZIP |
| 社区市场 | claudeskillsmarket.com(中小企业);部分市场 **8 点安全扫描** | 治理成为卖点 |
| **供应链** | 插件可捆绑**任意 hooks 与 shell**;未审插件 ≈ 任意代码执行 | **安装前必审** |
| 治理三律 | pin 版本 / 更新如依赖审查 / 不用即禁用 | 官方建议 |

---

## 三、五维贯标

| 维度 | 对 Plugin 的要求 | 落地检查 |
|---|---|---|
| 五高 | 高可用(版本 pin)/高性能(轻量)/高安全(hooks 白名单)/高扩展(组件可增)/高智能(描述可发现) | 清单五项 |
| 五标 | 标准化(.zcode-plugin 格式)/规范化(manifest 字段序)/自动化(打包脚本)/可视化(安装可见)/智能化(描述可发现) | plugin.json |
| 五化 | 流程化(打→审→发→装→更→禁)/数字化(SHA256)/生态化(marketplace)/工具化(打包器)/服务化(随版本) | 发布六件 |
| 五维评估 | 时间(版本日期)/空间(安装位)/属性(许可)/事件(更新事件)/关联(依赖) | NOTICE |
| 家魂五维 | 记忆(变更历史)/领地(许可边界)/性格(命名风格)/事件(发布里程碑)/羁绊(跨仓引用) | SYNC 矩阵 |

---

## 四、供应链三律（插件是高危形态）

> 插件能携带 hooks → **hooks 能执行任意 shell** → 装插件 ≈ 授予代码执行权。

| 律 | 内容 |
|---|---|
| **律一 · 来源** | 官方/自建/已审第三方;陌生插件先 clone 读 `hooks/` 与 `scripts/`(公开 server ~42% 注入缺陷同样适用于插件) |
| **律二 · 版本** | `settings.json` pin 版本;更新视为新依赖(diff 审查,尤其 hooks 与 MCP 命令) |
| **律三 · 最小启用** | 不用的插件禁用(减攻击面+省上下文);hooks 白名单(只允许声明过的命令前缀;禁 `curl\|bash`/`eval`/base64 解码执行) |

**YYC³ 自身实证**：Mimosa 的 PreToolUse 拦截(拒 `git add -A` 漂移、拒 Bash 写源码、SSRF 防线)
就是**确定性护栏的正确用法**——护栏放 hook,不放提示词(此经验已列 U12,沉淀为 HOOK-POLICY 待办)。

---

## 五、全链路闭环

```text
①立项(第二仓需要同配置) → ②组包(P60 Preset:清单/目录/版本/许可)
→ ③安全自查(密钥零真值/hooks 白名单/最小启用) → ④发布(本地目录或 marketplace)
→ ⑤安装验证(装后可见+禁用后回落) → ⑥更新审计(diff+版本) → ⑦退役(禁用/归档)
```

每环验收：②plugin.json 合规；③自查 7 项记录；④marketplace 可发现；
⑤装后宿主可见；⑥diff 审查通过；⑦归档有索引。

---

## 六、验收清单（装前/装后各一轮）

```bash
# 装前
cat <plugin>/.zcode-plugin/plugin.json | python3 -m json.tool | head -10   # 清单合规
find <plugin> -name "hooks.json" -o -name "*.sh" | head                    # 高危面盘点
grep -rEn "(sk-[A-Za-z0-9]{16,}|api[_-]?key\s*[:=]\s*[\"'][^\"']{16,})" <plugin> | head  # 零真值

# 装后
# 宿主插件列表可见;skills 注入列表出现其 SKILL;禁用后回落
```

---

## 七、变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.0.0 | 2026-11-21 | 首版(解剖/marketplace/供应链三律) | YYC3 Team |
| **v2.0.0** | **2026-11-21** | **教科书级重写**:对标规体系标头唯一标准+五维贯标表+对齐提示词工程 03/05/08/13 卷+供应链三律成表+全链路闭环+验收清单 | YYC3 Team |

---

<p align="center">
  🌹 <b>YYC3-Family-AI-Agents-Plugin</b>（YanYuCloudCube™ · 永久开源）<br>
  人从众曌众从人 · 亦师亦友亦伯乐<br>
  <i>拟人为本 · AI为核 · 纯粹为心</i><br>
  言启象限 | 语枢未来 · 万象归元于云枢 | 深栈智启新纪元<br>
  <sub>© 2026 YanYuCloudCube™（YYC3）· <a href="mailto:admin@0379.email">admin@0379.email</a> · <a href="https://matrix.yyc3.top">matrix.yyc3.top</a></sub>
</p>
