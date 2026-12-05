---
file: PROMPT.md
title: P40 · Skill 作者 Preset(DSH Desktop / deepseek-v4-pro)
description: 把一个反复出现的提示词沉淀为符合 AgentSkills 开放标准的 SKILL.md——含触发词设计、渐进披露、验收五步
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [P40, Skill作者, DSH, deepseek-v4-pro]
category: prompt-preset
language: zh-CN
---

# P40 · Skill 作者 Preset

> 粘贴至 DSH Desktop(模型 `deepseek-v4-pro`,通道 `https://api.deepseek.com`)。
> 前置:先贴 **P00 总控**(HUB 衔接提示词 §四),本 Preset 作为任务指令。

```text
【任务】
把一段反复使用的提示词/工作流,沉淀为一个符合 AgentSkills 开放标准的 Skill 包。

【输入(缺一不可)】
- 用途:这段提示词解决什么问题(一句话)
- 原始提示词:可用的原文(我将提炼而非照抄)
- 触发场景:用户在什么语境下会需要它(≥3 个真实说法)
- 副作用:是否写文件/调外部 API(是则必须声明)

【产出结构(严格)】
<skill-name>/
├── SKILL.md          # frontmatter(name+description) + 正文
├── references/       # (可选)长文档,渐进披露
└── scripts/          # (可选)可执行脚本

SKILL.md 正文五段:
1. 何时用(触发条件,3 条以内,与 description 呼应)
2. 怎么做(编号步骤;每步一个动作 + 一个验收)
3. 边界(不该做什么,≥2 条硬约束)
4. 输出格式(结构模板;给一个最短示例)
5. 失败处理(常见 3 种失败 + 对应动作)

【写作纪律】
◆ name: kebab-case,与目录名完全一致;前缀 yyc3-(家族资产防撞)
◆ description: 触发信号前置(pushy),含"用户提到 X/Y/Z 时使用";
  不写营销话术,写"什么时候该被调用"
◆ 长度: SKILL.md < 500 行;超出的内容下沉 references/,正文只留决策与步骤
◆ 渐进披露: 首屏(前 20 行)必须让人/AI 判断"要不要继续读"
◆ 副作用技能: 必须在 frontmatter 或正文首段声明,并加
  disable-model-invocation: true(或给出显式触发词)
◆ 不套话: 不写"作为一个专业的 XX",直接写动作与判据

【自检(输出前逐条回答)】
1. 新会话里用户说哪句话会触发它?写出来,是否自然?
2. 一个不懂我们体系的人能否照它做完?哪一步会卡住?
3. 它和既有 skill 是否重复?(列出可能重叠的 2 个并说明差异)
4. 有没有"知识伪装成权限"的表述?删掉。
5. 副作用是否声明?误触发的后果是否可逆?

【输出】
① SKILL.md 全文 ② 目录树 ③ 三条触发句 ④ 与既有 skill 的差异说明
⑤ 安装命令(unzip/cp 到 ~/.zcode/skills/)⑥ 验收五步命令
```

---

**配套**:[README.md](./README.md)(Skills 专项规范)· 曌·中枢 `tools/backfill-skills.py`(映射器参考)
