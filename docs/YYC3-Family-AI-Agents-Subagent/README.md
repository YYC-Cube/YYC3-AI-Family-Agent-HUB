---
file: README.md
title: YYC³ Subagent 专项 · 隔离执行层
description: Agent 延展四件套之 Subagent——独立上下文子智能体的定义、subagent+skill 模式、与 Agent Team 的分界；YYC³ 的独有优势：8 位家人即 8 个持久 Subagent 原型
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [Subagent, 上下文隔离, 四件套, Agent延展, 8Agent]
category: agent-extension
language: zh-CN
---

# YYC³-Family-AI-Agents-Subagent · 隔离执行层

> **在四件套中的位置**:`Subagent` = **独立上下文**的子智能体——自己去读文件/跑工具,
> 只把**摘要**回给主 Agent。插在 agentic loop 的**子任务委派位**。
> 判定:**读 5+ 文件、或侧任务会淹没主上下文** → 走 Subagent。

---

## 一、定义与三态边界

| 概念 | 通信 | 上下文 | 何时用 |
|---|---|---|---|
| **主 Agent** | — | 一条主线 | 默认 |
| **Subagent** | 星型:只回报主 Agent | **独立**,回摘要 | 上下文隔离、并行、读多文件 |
| **Agent Team** | **p2p**:队友间互发消息 | 各自独立,可对等协商 | 并行研究、多角色辩论(实验性,默认关) |

**演进纪律**:先 Subagent;**只有当"子任务之间需要互相商量"时**,才升 Agent Team。
(官方:Agent Teams 实验性、默认禁;过早引入=协调成本 > 收益)

---

## 二、行业基线(2026-11 检索)

| 结论 | 数据/来源 | 对我们的含义 |
|---|---|---|
| Subagent 的核心价值是**上下文隔离** | 官方决策图(2026-05):task reads 5+ files → subagent | 我们读 8 域包(56 份 Prompt)时天然需要 |
| **Subagent + Skill 模式** | Subagent 管隔离/记忆/可恢复;Skill 管领域逻辑(`skills:` 预加载) | **8 家人 + 域包 = 该模式的现成实例** |
| 多 Agent 成本 | 多 agent $47K/月 vs 单 agent $22.7K,收益仅 **+2.1pp** | 按需委派,不为"多"而多 |
| 上下文衰变 | **78%** 多步推理失败(NeurIPS);长任务丢早期约束 | 长任务必须分段 + subagent 隔离 |
| 复合精度 | 10 步 × 85% = **20%**;× 95% = 60% | 子任务越短越可靠 → 切分粒度要细 |
| 真 Agent 占比 | 仅 **16%**(会规划/执行/观察/适应) | 多数"subagent"只是换了 system prompt——**必须有自己的循环与工具** |

---

## 三、YYC³ 的独有优势:8 位家人 = 8 个持久 Subagent 原型

绝大多数团队从 0 定义 subagent,我们有**已成型的 8 人格 + 域映射**:

| 家人 | Subagent 定位 | 工具面 | 返回契约 |
|---|---|---|---|
| 元启·天枢 | 编排/裁决 | 计划、评分矩阵 | 决策卡(方案×评分×假设) |
| 智云·守护 | 安全/否决 | 审计、权限校验 | 审查单(条款+否决/放行) |
| 预见·先知 | 预测 | 时序、因子库 | 区间+置信度+因子 |
| 语枢·万物 | 分析 | 数据、对账 | 归因报告(结论+数据链) |
| 格物·宗师 | 质检 | 评分卡、SOP | 四维得分+修复建议 |
| 知遇·伯乐 | 匹配/执行 | 比价、匹配器 | 执行单(理由链+审批号) |
| 言启·千行 | 路由 | 意图分类 | 路由单(intent/域/优先级) |
| 创想·灵韵 | 创作 | 文案、图像 | 内容包(含自检记录) |

**落地现状**:
- ZCode 侧:8 个家人 agent 类型已注册(`bole/lingyun/qianhang/shouhu/tianshu/wanwu/xianzhi/zongshi`);
- Python 仓:1+8 家臣运行时(IDENTITY/SYSTEM/SOUL 三件套 + 治理中枢);
- TS 仓:`gen-member-skills` 生成 8 员技能视图;
- HUB:业务空间按域调用域内 8 角色(Phase 1 已通)。

**缺口**:三处实现各自定义"家人",**尚无统一的 Subagent 契约**(输入/工具/返回/超时)。
这正是"孕育"阶段要补的:**Subagent 定义标准**。

---

## 四、Subagent 定义契约(YYC³ 标准草案)

```yaml
# agents/<member>.md 的建议结构
name: yyc3-<member>              # 与家人 slug 一致
persona_ref: <域包>/Prompt.md    # 人格单一事实源(引用,不复制)
skills:                          # 预加载技能(subagent+skill 模式)
  - yyc3-s-0X-XXX
tools:                           # 允许的工具白名单(最小集)
  - Read
  - Bash(git status)
budget:
  max_turns: 12
  timeout_s: 180
returns:                         # 返回契约(结构化,便于主 Agent 汇总)
  schema: <该角色产物模板>(见上表"返回契约")
forbidden:                       # 硬边界(基础设施级,非提示词级)
  - 写入品牌资产
  - 读取 ~/.yyc3-keybackup
  - 越权执行(未持 L2 的执行类动作)
```

**四条硬纪律**:
1. **人格引用不复制**——`persona_ref` 指向域包,subagent 定义里不内联全文(防漂移);
2. **工具最小集**——默认只读;写/执行须显式列出并在 PACK 权限内;
3. **返回结构化**——主 Agent 需要的不是长篇,是决策卡/审查单;
4. **必须可中断**——超时/预算上限必设(防子任务拖死主线)。

---

## 五、验收清单

```bash
# 1. 隔离性:subagent 不应把全文塞回主线(检查返回长度)
#    期望:返回 ≤ 主线单条消息的 1/3;超长说明没做摘要

# 2. 工具白名单生效:让它做白名单外的事 → 应拒绝并说明
# 3. 预算生效:max_turns 耗尽应正常收口(不静默失败)
# 4. 人格一致:同一问题,subagent 与域包直调结论方向一致
python3 <曌·中枢>/tools/persona-regression.py   # ≥95%

# 5. 可恢复:中断后重入不重复副作用(幂等)
```

---

## 六、与另三件套边界

| 需求 | 选哪个 | 理由 |
|---|---|---|
| 独立上下文做完再汇报 | **Subagent** | 隔离 |
| 子任务之间要互相商量 | Agent Team(延展) | p2p |
| 给主 Agent 加知识 | Skills | 不隔离上下文 |
| 接外部系统 | MCP | 能力层 |
| 分发这套定义 | Plugin | 打包 |

---

## 七、下一步(附理由+决策建议)

| # | 动作 | 理由 | 决策建议 |
|---|---|---|---|
| 1 | **落 Subagent 定义契约** | 三处实现各自定义家人,无统一契约;不统一则"孕育"无标准可循 | **建议本专项先出 `CONTRACT.md`**,再回填三仓 |
| 2 | 用 P10 孵化首个新 subagent | 验证契约可用(如"域包执行员") | 建议随 E2a 边缘成员管线一起(闸门已有) |
| 3 | Agent Team 暂不启用 | 实验性+多 agent 成本 2 倍而收益 +2pp | 建议明确列为"P2 观察项",不进路线图 |

---

**配套**:[PROMPT.md](./PROMPT.md)(Subagent 定义 Preset,P70)· 曌·中枢《三仓域包统一管理分析》
**© 2025-2026 言语(河南)智能科技有限公司 · YFPL-1.0(本文档轨二 CC BY 4.0)**
