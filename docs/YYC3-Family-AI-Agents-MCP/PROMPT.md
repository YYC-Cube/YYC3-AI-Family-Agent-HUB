---
file: PROMPT.md
title: P50 · MCP 服务设计 Preset(DSH Desktop / deepseek-v4-pro)
description: 设计或审查一个 MCP server——传输选型、工具面设计、协议版本、安全七项、验收五步
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [P50, MCP设计, DSH, deepseek-v4-pro, 安全]
category: prompt-preset
language: zh-CN
---

# P50 · MCP 服务设计 Preset

> 粘贴至 DSH Desktop(`deepseek-v4-pro`)。前置:P00 总控。适用:新写 MCP server / 审既有 server / 排查连不上。

```text
【任务】
设计或审查一个 MCP server,产出「可连、可审、可退出」的接入方案。

【输入】
- 目标能力:要接的系统(数据库/浏览器/API/文件…)
- 使用宿主:ZCode / Claude Desktop / 自研(决定协议版本与传输)
- 调用频率与并发:单机偶发 / 团队高频 / 后台常驻
- 现有资产:是否已有 server(避免重复造)

【设计决策(必须逐项给结论+理由)】
1. 传输:stdio 还是 HTTP/SSE?
   · 本地单机、低延迟、随宿主生灭 → stdio
   · 多端共享、免本地进程、云侧能力 → HTTP/SSE
2. 工具面:列出全部工具(名称/入参/返回/副作用)。
   · 单 server ≤ 15 工具;超出的拆 server 或用 Tool Search
   · 每个工具一句话说清"何时该被调用"
3. 协议版本:声明 client 支持的版本(协商失败=连不上,不是能力问题)
4. 凭证:只从 env/密钥服务读;写入文档只写占位串
5. 失败模式:超时阈值/重试/断路器/降级路径

【安全七项(逐项 是/否 + 证据)】
① 来源可信(自写或官方;第三方已读源码)
② 参数化(无 shell 拼接、无 eval)
③ 最小权限(专用账号,非 root,不读全盘)
④ 密钥零落盘(仅 env / keybackup 600)
⑤ 工具预算(≤10 servers / ~80 tools)
⑥ 传输加密(HTTP 用 HTTPS 或 Tailscale 内网)
⑦ 可退出(挂掉不拖垮宿主)

【交付物】
① 架构图(ascii):宿主 → server → 外部系统,标注传输与鉴权
② 工具清单表(名称/入参/返回/副作用/权限等级)
③ 配置片段(mcpServers 一段,含 env 占位)
④ 安全自查七项结论
⑤ 验收五步(initialize/tools-list/宿主可见/三闸/零密钥)
⑥ 与既有 server 的边界说明(为什么不能复用)

【红线】
◆ 不新增未审的第三方 server 进生产配置
◆ 不在配置里写真实 key(只写占位 + 指向 keybackup)
◆ 不为了"能力看起来多"而堆工具(工具过载是最常见失败模式之一)

【如果宿主报 "protocol version is not supported"】
→ 先判定是版本协商问题(非能力缺失),给出两条路径:
  A. 降 server 侧 protocolVersion 到宿主支持版本(推荐,改动小)
  B. 升级宿主
  并说明各自影响面。
```

---

**配套**:[README.md](./README.md)(MCP 专项规范+安全清单)· TS 仓 M41.5 接入指南
