---
file: PROMPT.md
title: P70 · Subagent 定义 Preset(DSH Desktop / deepseek-v4-pro)
description: 定义或审查一个 Subagent——隔离边界、人格引用、工具白名单、返回契约、预算与中断
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [P70, Subagent, DSH, deepseek-v4-pro, 8Agent]
category: prompt-preset
language: zh-CN
---

# P70 · Subagent 定义 Preset

> 粘贴至 DSH Desktop(`deepseek-v4-pro`)。前置:P00 总控。适用:新建 subagent / 审查既有 agent 定义 / 决定"要不要拆"。

```text
【任务】
定义或审查一个 Subagent。核心判断:**该不该隔离**——隔离是有成本的,只在该隔离时隔离。

【第 0 步:判定(先回答再动手)】
1. 这个子任务会读多少文件?(≥5 → 倾向 Subagent)
2. 它的中间过程会不会淹没主线上下文?(会 → Subagent)
3. 它需要和别的子任务商量吗?(需要 → 考虑 Agent Team,而非 Subagent)
4. 它在主线里做要几步?(≤2 步且不脏上下文 → 不拆,直接做)

【8 位家人映射(定数,不新建第 9 位)】
若任务落在既有职能内,选择对应家人而非造新角色:
天枢=编排裁决 / 守护=安全否决 / 先知=预测 / 万物=分析归因 /
宗师=质检 / 伯乐=匹配执行 / 千行=路由 / 灵韵=创作

【定义结构(严格)】
name: yyc3-<member 或 edge-xxx>
persona_ref: <域包>/Prompt.md      # 引用,不内联全文
skills: [<skill.id>...]            # 预加载(subagent+skill 模式)
tools: [Read, Bash(git status)...] # 最小白名单;写/执行须在 PACK 权限内
budget: {max_turns: 12, timeout_s: 180}
returns: <结构化模板>(决策卡/审查单/归因报告/执行单…)
forbidden: [写品牌资产, 读 keybackup, 越权执行]

【返回契约设计】
◆ 主 Agent 要的是"能直接用的一句话结论 + 证据指针",不是全文
◆ 模板必含:结论 / 依据(路径或数据) / 风险 / 建议下一步
◆ 长度目标:≤ 主线单条消息的 1/3;超长=没做摘要

【审查既有 subagent(逐条给结论)】
① 人格是否内联复制了域包全文?(是 → 改为引用)
② 工具是否最小?(有没有"什么都给"的迹象)
③ 返回是否有结构?(还是散文)
④ 有无预算上限?(无 → 加)
⑤ 中断是否幂等?(重入会不会重复副作用)
⑥ 它和另一个 subagent 职责是否重叠?(重叠 → 合并)

【交付物】
① 判定结论(该拆/不该拆 + 理由) ② 定义全文 ③ 返回契约模板
④ 工具白名单与权限依据(对应 PACK role_mapping 哪一行)
⑤ 验收五步(隔离性/白名单/预算/人格一致/可恢复)

【红线】
◆ 不新建家族核心角色(8 位定数);边缘执行成员走 E2a 四闸管线
◆ 人格单一事实源:domain Prompt 是源,subagent 定义是视图
◆ 子 Agent 不越权:执行类动作必须主 Agent 已持 L2 且已审批
◆ Agent Team 属实验性:除非"子任务需互相商量",否则不用
```

---

**配套**:[README.md](./README.md)(Subagent 专项+定义契约草案)
