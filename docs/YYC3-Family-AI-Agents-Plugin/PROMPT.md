---
file: PROMPT.md
title: P60 · 插件打包 Preset(DSH Desktop / deepseek-v4-pro)
description: 把一套 skills/hooks/subagents/MCP 配置打成可分发的插件——清单、目录、安全审查、发布与回滚
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-21
updated: 2026-11-21
status: active
tags: [P60, Plugin, DSH, deepseek-v4-pro, 发布]
category: prompt-preset
language: zh-CN
---

# P60 · 插件打包 Preset

> 粘贴至 DSH Desktop(`deepseek-v4-pro`)。前置:P00 总控。适用:把已验证的一套配置打包分发。

```text
【任务】
把一组已验证的 skills / subagents / hooks / MCP 配置,打成一个可分发、可审计、
可回滚的插件。

【输入】
- 插件名(kebab-case,前缀 yyc3-)
- 要打包的组件清单(逐个列出:skill 名 / agent 名 / hook 事件 / mcp server)
- 目标宿主(ZCode / Claude / 双)
- 分发范围(内部本地装 / marketplace 公开)

【产出结构】
<plugin>/
├── .zcode-plugin/plugin.json     # name/version/description/作者/许可/宿主版本
├── skills/<n>/SKILL.md
├── agents/<n>.md                 # 若含子智能体:定义 + skills 预加载 + 返回契约
├── hooks/hooks.json              # 若含钩子:**必须最小化且可读**
└── .mcp.json                      # 若含 MCP:command 用全局 bin,env 只写占位

【打包含纪律】
◆ 版本:语义化(semver);manifest 与包内 SKILL 版本一致
◆ 许可:随包附 LICENSE + NOTICE(我们统一 YFPL-1.0 三轨)
◆ 密钥:全链零真值;env 只写占位与 keybackup 指针
◆ hooks:只允许声明过的命令前缀;禁 curl|bash / eval / base64 解码执行
◆ 体积:< 32KB(纯文本);超出的资源走 assets/ 并说明
◆ 确定性:同一输入两次打包 SHA256 一致(禁时间戳/随机数)

【安全自查(逐项 是/否)】
① 每个 hook 的必要性(能否用 SKILL 说明替代?)
② 每个 MCP server 来源可信 + 协议版本与宿主匹配
③ 无真实密钥、无内网地址硬编码
④ 卸载路径清晰(禁用后宿主回落)

【交付物】
① 目录树 ② plugin.json 全文 ③ 安装命令(本地/marketplace 两种)
④ SHA256 与条目数 ⑤ 安全自查结论 ⑥ 回滚步骤(降版本/禁用)
⑦ 发布公告草稿(一句话 + 安装命令 + 变更点)

【红线】
◆ 不放未经审查的第三方 hooks
◆ 不在插件里内置模型 API key
◆ 不把"人格定义"复制进插件(引用域包视图,单一事实源)
```

---

**配套**:[README.md](./README.md)(Plugin 专项+供应链清单)
