---
file: README.md
title: YYC³ MCP 专项 · 能力接入层
description: Agent 延展四件套之 MCP——stdin/HTTP 双传输的定义、规模数据、安全清单、YYC³ family-server 现状与协议版本兼容缺口(U10)
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [MCP, ModelContextProtocol, 四件套, Agent延展, 安全]
category: agent-extension
language: zh-CN
---

# YYC³-Family-AI-Agents-MCP · 能力接入层

> **在四件套中的位置**:`MCP` = 给 Agent「**能不能做**」的能力层——连接外部系统
> (数据库/浏览器/Slack/GitHub/API),插在 agentic loop 的**工具调用位**。
> 与 Skills 的关系:**互补而非替代**——MCP 给能力,Skill 给用法知识。
> 最佳实践(官方):**每个 MCP server 配一个讲解工作流的 skill**。

---

## 一、定义与两种传输

**MCP (Model Context Protocol)**:Agent ↔ 外部系统的标准协议(JSON-RPC)。
两种传输:

| 传输 | 形态 | 特点 | 适用 |
|---|---|---|---|
| **stdio** | 本地子进程,逐行 JSON-RPC | 低延迟、零网络、随宿主生命周期 | 本地工具、单机 |
| **HTTP/SSE(远程)** | URL 直连 | 多端共享、免本地进程 | 团队共用、云侧能力 |

**协议版本纪律**:双方必须协商到同一版本。版本不兼容 = 连不上(与能力无关)。

---

## 二、行业基线(2026-11 检索)

| 指标 | 数据 | 含义 |
|---|---|---|
| servers 总数 | **20,561**(远程托管 1,446,占 7%) | 生态极大,发现难 |
| 官方参考服务器 | 11 个 / **92,013 stars** | 权威样例 |
| awesome 清单 | **97,731 stars** | 社区索引 |
| npm 周下载(11-08~14) | sdk **89.1M** · @playwright/mcp 10.8M · filesystem 1.27M · **mcp-remote 1.72M** | 接入层已成基础设施 |
| 摩擦实测 | npx `preferOnline` 断网回退 **~70s**;11 个 npx 并发 **6/11 超时** | **npx 不是低摩擦形态** → 用全局 bin |
| **安全** | 约 **42%** 扫描样本存在**命令注入**缺陷(2026-07) | 装 MCP 前必审 |
| 工具预算 | 建议 **≤10 servers / 项目**,**~80 tools** 总上限 | 超限 = 上下文被工具描述吃光 |

---

## 三、YYC³ 落地现状(实测 2026-11-21)

| 项 | 现状 |
|---|---|
| 服务实现 | TS 仓 `yyc3-family-server`(stdio `serveMcpStdio` + HTTP `serveMcpHttp`,v2.56.0) |
| 接入形态 | 全局 bin `yyc3-family-server`(**非 npx**,规避 70 秒坑) |
| 三闸 env | `LLM_STEP=1` + `LLM_STEP_CONFIRM` + `LLM_STEP_PROVIDER=local` + `BASE_URL=http://100.126.132.112:10086/v1` + `MODEL=nemotron-3.5-super-vl` + `LOCAL_GATEWAY_API_KEY`(占位串,真值不入库) |
| 技能面 | 45 技能单服务(Strata 式"一个 server 聚合成千工具"同构) |
| **🔴 U10 兼容缺口(11-21 实测)** | 本机 ZCode 报 `Server's protocol version is not supported: 2026-07-28`——server 声明的协议版本客户端不支持;**MCP 通道当前不可用**(能力未失,是版本协商失败) |
| 降级现状 | 外部家人编排 `blueprint-13 @ http://127.0.0.1:3130` 自动装配;**LLM 语义执行臂三闸放行已启用(local 档真实计费调用)**;外部家人编排 `fetch failed` 走确定性臂兜底 |

> **U10 定性**:不是"未配置",是**协议版本协商失败**。处置二选一:
> ① 降 server 的 `protocolVersion` 到客户端支持版本(推荐,改一行+重发版);
> ② 升级 ZCode 到支持 2026-07-28 的版本。**待授权/待 TS 会话执行**。

---

## 四、安全清单(装/写 MCP 必过 7 项)

1. **来源**:官方仓 or 自己写;第三方必读源码(42% 有命令注入);
2. **命令注入**:凡把参数拼进 shell 的地方一律参数化(禁 `shell=True` + 拼接);
3. **权限最小**:server 进程用最小权限账号;不读全盘、不 root;
4. **密钥**:只从 env/密钥服务读;**真值零落盘**(`~/.yyc3-keybackup` 600);
5. **工具预算**:≤10 servers;单 server 工具数控制;超限启用 Tool Search;
6. **网络**:远程 MCP 用 HTTPS;内网用 Tailscale;不裸曝公网;
7. **可退出**:任何 server 挂掉不得拖垮宿主(超时/重连/断路器)。

---

## 五、验收清单(新接入必跑)

```bash
# 1. 协议握手(直接问 server 要版本,绕过宿主)
printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2026-07-28","capabilities":{},"clientInfo":{"name":"probe","version":"0"}}}' | yyc3-family-server 2>/dev/null | head -1

# 2. 工具列表可达
printf '%s\n' '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | yyc3-family-server 2>/dev/null | head -c 300

# 3. 宿主侧可见(重启 ZCode 后)
#    期望:mcp__yyc3-family__* 工具出现在工具列表

# 4. 三闸生效:未设确认串时调用应被拒
env -u LLM_STEP_CONFIRM yyc3-family-server   # 期望:拒绝真实调用

# 5. 零密钥落盘
grep -rn "sk-\|api_key.*[A-Za-z0-9]\{20,\}" ~/.zcode/cli/config.json 2>/dev/null | head -3
```

---

## 六、与另三件套边界

| 需求 | 选哪个 | 理由 |
|---|---|---|
| 连数据库/浏览器/第三方 API | **MCP** | 跨系统标准协议 |
| 单原子函数、无状态、低延迟 | **Function Calling**(延展) | 无需协议封装,直接注册 |
| 私有文档检索 | **RAG**(延展) | 检索式事实注入 |
| 教 Agent 怎么用某 server | Skills | MCP 给能力,Skill 给用法 |
| 同一 MCP 配置分发多仓 | Plugin | 打包载体 |

---

## 七、下一步(附理由+决策建议)

| # | 动作 | 理由 | 决策建议 |
|---|---|---|---|
| 1 | **修 U10 协议版本** | MCP 是四件套里唯一"已实装但连不上"的,修好才谈分发 | **建议立即修**(降 server 版本号,TS 会话一行改动+重发 2.57.0) |
| 2 | 为每个 server 配 skill | 官方最佳实践;我们有 45 技能却无"用法说明" | 建议首批 3 个高频 server 各写 1 篇 |
| 3 | 工具预算盘点 | 已装 5 个 MCP server,距 10 上限尚有余量 | 建议入册前先盘点工具数 |

---

**配套**:[PROMPT.md](./PROMPT.md)(MCP 设计 Preset,P50)· TS 仓 `docs/YYC3-AI-Family-Agent-MCP接入指南-M41.5.md`
**© 2025-2026 言语(河南)智能科技有限公司 · YFPL-1.0(本文档轨二 CC BY 4.0)**
