---
file: YYC3-HTML-多维度组合玩法-教学指导.md
title: YYC³ HTML 多维度组合玩法 · 教科书级教学指导
description: 以现代 CSS / JavaScript / Web API 为素材，拆解 14 组可复用的多维度组合配方，配套社区案例、验收指标、降级策略与 12 课时教学法
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-27
updated: 2026-11-27
status: active
tags: [html, css, javascript, web-api, view-transitions, scroll-driven, teaching]
category: guide
language: zh-CN
audience: developers,designers,teachers
complexity: advanced
---

# YYC³ HTML 多维度组合玩法 · 教科书级教学指导

> **定位**：不是「新特性清单」，而是「把新特性组合成可交付玩法」的教材。
> **前置阅读**：《YYC³ HTML 设计指导文档 v2.1》（令牌、组件、图标、枢纽规范）。
> **配套产物**：`YYC3-HTML-HUB.html`（多页面衔接枢纽）。
> **学习承诺**：完成 12 课时与 1 个综合项目后，能够独立设计并交付「视觉叙事 / 交互工具 / 数据终端」三类组合应用。

---

## 目录

- [一、如何使用本教材](#一如何使用本教材)
- [二、总论：为什么是组合玩法](#二总论为什么是组合玩法)
- [三、2026 技术地形图](#三2026-技术地形图)
- [四、组合配方库（14 组）](#四组合配方库14-组)
- [五、编排与工程化](#五编排与工程化)
- [六、社区案例拆解](#六社区案例拆解)
- [七、教学法：12 课时与考核](#七教学法12-课时与考核)
- [八、落地路线与附录](#八落地路线与附录)

---

## 一、如何使用本教材

### 1.1 三条学习路径

| 路径 | 适合人群 | 必学配方 | 结课作品 |
| ------ | ---------- | ---------- | ---------- |
| **视觉叙事** | 设计、品牌、内容 | 01 滚动叙事、02 跨页转场、03 共享元素、04 原生轮播 | 一页式品牌故事 |
| **交互工具** | 前端、产品 | 05 零 JS 弹层、06 悬浮预览、07 定制表单、08 上下文工具条 | 无框架表单工作台 |
| **数据终端** | 数据、运营、工程 | 09 离线工作台、10 实时大屏、11 浏览器 AI、12 PWA 知识库 | 离线可用的数据看板 |

> 三条路径共用「第五章 编排与工程化」与「第七章 教学法」，差异只在配方选读。

### 1.2 能力分级

| 等级 | 能力描述 | 判定标准 |
| ------ | ---------- | ---------- |
| **L1 会用** | 能照配方复现 | 代码可运行，交互闭环，无控制台错误 |
| **L2 会改** | 能替换数据与视觉，做降级 | 目标浏览器全部可用，旧浏览器有兜底 |
| **L3 会创** | 能拆解场景并重组配方 | 独立产出新组合，通过验收指标与评审 |

### 1.3 每张配方卡的结构

```
适用场景 → 技术配方 → 结构图 → 核心代码 → 社区案例 → 验收指标 → 降级方案 → 变异玩法
```

**使用方式**：先读「适用 / 不适用」，确认场景匹配；再抄「核心代码」跑通；最后按「变异玩法」做二次创作。

---

## 二、总论：为什么是组合玩法

### 2.1 单点技术的边际收益正在递减

现代浏览器每年新增数十项能力，但单独使用任何一项，提升都有限：滚动动画只解决「动」，View Transitions 只解决「转场」，Popover 只解决「层」。真正决定体验的是它们之间的**协作关系**。[cite:1][cite:3]

一个可验证的例子：跨页转场的顺滑感来自「跨文档 View Transitions + 预渲染 + 首屏稳定布局」三件事同时成立；只做转场而不预渲染，用户仍会看到白屏。[cite:5][cite:21]

### 2.2 三维组合模型

```
                 ┌──────────────────────────────┐
                 │        体验目标（场景）        │
                 └──────────────┬───────────────┘
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
┌───────────────┐       ┌───────────────┐       ┌───────────────┐
│   表现层       │       │   交互层       │       │   数据层       │
│ 动效 / 转场    │  ×    │ 弹层 / 表单    │  ×    │ 存储 / 计算    │
│ 排版 / 主题    │       │ 手势 / 键盘    │       │ 实时 / 离线    │
└───────────────┘       └───────────────┘       └───────────────┘
        └───────────────────────┼───────────────────────┘
                                ▼
                    ┌───────────────────────┐
                    │  可交付组合（配方卡）   │
                    └───────────────────────┘
```

| 维度 | 解决的问题 | 代表技术 |
| ------ | ---------- | ---------- |
| **表现层** | 用户「看到什么、感觉多快」 | 滚动驱动动画、View Transitions、容器查询、`@starting-style` |
| **交互层** | 用户「怎么操作、是否顺手」 | Popover、Invoker Commands、Interest Invokers、可定制表单 |
| **数据层** | 内容「从哪来、算得快不快」 | IndexedDB、Web Worker、SSE/WebSocket、WebGPU |

### 2.3 组合矩阵

| 场景 | 表现层 | 交互层 | 数据层 | 推荐配方 |
| ------ | -------- | -------- | -------- | ---------- |
| 品牌长页 | 滚动动画 + 视差 | 锚点导航 | 静态数据 | 01 |
| 文档站 | 跨页转场 | 目录 / 搜索 | 预渲染 | 02 |
| 商品/作品集 | 共享元素 | 卡片点击 | 图片懒加载 | 03 |
| 画廊 / 轮播 | 原生滚动动画 | 滚动标记 | 无 | 04 |
| 设置中心 | 顶层层级动画 | Popover / Dialog | localStorage | 05 |
| 用户名片 | 悬浮卡 | Interest Invokers | 按需请求 | 06 |
| 表单工作台 | 定制控件 | 原生校验 | IndexedDB | 07 |
| 阅读器 | 上下文工具条 | Selection API | 本地笔记 | 08 |
| 离线报表 | 虚拟滚动 | 拖拽导入 | IndexedDB + Worker | 09 |
| 实时大屏 | Canvas | 筛选器 | SSE + Worker | 10 |
| AI 工具 | 进度与骨架 | 对话式输入 | WebGPU | 11 |
| 离线知识库 | 主题与排版 | 搜索 / 安装 | Service Worker | 12 |
| 多标签应用 | 同步提示 | 广播 | BroadcastChannel | 13 |
| 无障碍主题 | 自适应 | 键盘 / 读屏 | 偏好存储 | 14 |

### 2.4 组合设计五步法

1. **定场景**：写清「谁、在什么设备、完成什么任务」，不写技术名。
2. **列约束**：目标浏览器、离线要求、首屏预算、无障碍等级。
3. **选基座**：优先用语义 HTML 与 Baseline 能力打底（`<dialog>`、`<details>`、`popover`）。
4. **加增强**：叠加 1–2 项领先能力（View Transitions、锚点定位、滚动驱动）。
5. **设降级**：为每一项增强写出「不支持时的等价路径」，再开始写代码。

### 2.5 渐进增强三层

| 层 | 内容 | 失败后果 | 检查方式 |
| ------ | ------ | ---------- | ---------- |
| **L0 语义层** | HTML 结构、表单、链接、标题 | 不可用 | 禁用 CSS/JS 仍可读 |
| **L1 样式层** | CSS 布局、主题、响应式 | 难看但可用 | 关闭增强 CSS |
| **L2 行为层** | JS、动画、存储、实时 | 功能缺失但可降级 | 关闭 JS / 模拟旧浏览器 |

> **红线**：任何 L2 能力都不得成为完成核心任务的唯一路径。

### 2.6 与 YYC³ 方法论的映射

| YYC³ 维度 | 在本教材中的落点 |
| ------ | ------ |
| 高可用 | L0 语义层 + 降级矩阵 + 离线配方 |
| 高性能 | 性能预算、Worker、`content-visibility`、预渲染 |
| 高安全 | 特性检测、权限最小化、导入数据校验 |
| 高扩展 | 配方可拆分、可重组、可登记到 HUB |
| 高智能 | WebGPU 本地推理、渐进增强的 AI 入口 |
| 标准化 / 自动化 / 可视化 / 智能化 | 配方卡模板、验收脚本、结构图、注册表 |
| 五维（时间/空间/属性/事件/关联） | 版本记录、浏览器矩阵、能力属性、案例事件、配方依赖图 |

---

## 三、2026 技术地形图

### 3.1 已进入 Baseline 的稳定件

Baseline 表示「在主流浏览器的最新版本中可用」，适合作为组合的基座。[cite:3]

| 能力 | 关键作用 | 支持概况 | 教学建议 |
| ------ | ---------- | ---------- | ---------- |
| **Popover API** | 声明式弹层、轻关闭、顶层渲染 | Baseline 2024（Chrome 114 / Safari 17 / Firefox 125）[cite:10] | 所有弹层的第一选择 |
| **`@scope`** | 限制选择器作用域 | Baseline 2025（Firefox 146 起）[cite:4] | 组件化 CSS 的基础 |
| **Invoker Commands** | 纯 HTML 控制 dialog / popover | Baseline 2025（Chrome 135+）[cite:1][cite:25] | 替代大量 `onclick` |
| **`scrollbar-color`** | 滚动条着色 | Baseline 2025[cite:3] | 主题一致性 |
| **`content-visibility`** | 跳过屏外渲染 | 2025 年进入 Baseline[cite:22] | 长页/大列表必备 |
| **CSS Anchor Positioning** | 元素相对锚点定位 | Baseline 2026-01（Chrome 125+ / Firefox 147+ / Safari 26+）[cite:36] | 浮层、下拉、引导 |
| **滚动驱动动画** | 滚动进度直接驱动 CSS 动画 | 2026-10 进入 Baseline（Chrome 115+ / Firefox 159+ / Safari 26+）[cite:18][cite:34][cite:35] | 替代 scroll 监听 |
| **同文档 View Transitions** | 状态切换动画 | Chrome 111+ / Safari 18+ / Firefox 144+[cite:5] | 列表→详情 |
| **跨文档 View Transitions** | MPA 页面间转场 | Chrome 126+ / Safari 18.2+[cite:5][cite:8] | 文档站、官网 |

Interop 2026 已将跨文档 View Transitions 列为重点方向，跨引擎一致性仍在持续推进。[cite:7]

### 3.2 浏览器领先件（Limited Availability）

以下能力已在 Chromium 落地，但尚未三引擎齐备，适合「增强层」而非「基座」。[cite:1][cite:2][cite:25][cite:39]

| 能力 | 用途 | 支持现状 | 降级要点 |
| ------ | ------ | ---------- | ---------- |
| **Customizable Select** | 用 CSS 完全定制 `<select>` | Chrome 135+，其他引擎未齐[cite:26] | 保留原生 select |
| **`::scroll-marker` / `::scroll-marker-group`** | 原生轮播圆点 | Chromium 领先 | JS 生成圆点 |
| **Interest Invokers（`interestfor`）** | 悬停/长按触发浮层 | Chrome 142+[cite:11] | `mouseenter` + `focus` |
| **`popover="hint"`** | 不关闭其他浮层的提示层 | Chromium 领先 | 用 `popover="manual"` + 手动管理 |
| **`dialog[closedby]`** | Dialog 轻关闭 | Chromium 领先 | 点击遮罩手动关闭 |
| **CSS `if()`** | 属性值内条件判断 | Chrome 137+[cite:15] | 用 `@supports` / 类名 |
| **`sibling-index()` / `sibling-count()`** | 兄弟序号/总数 | Chrome 138+[cite:16] | JS 计算索引 |
| **Scroll-state Queries** | 吸附/吸顶/可滚动状态查询 | Chrome/Edge 133+，`scrolled` 144+[cite:13][cite:14] | IntersectionObserver |
| **元素级 View Transitions** | 子树独立转场、并发 | Chrome 147+[cite:9] | 整页转场 |
| **WebGPU** | 浏览器内 GPU 计算/渲染 | Chrome 113+ / Safari 26+ / Firefox 141+（平台差异）[cite:31] | WebGL / 服务端推理 |

> **纪律**：领先件必须包在 `@supports` 或特性检测中，且写出可用的 L1 版本。

### 3.3 技术能力矩阵

| 需求 | 首选（Baseline） | 增强（领先） | 不要用 |
| ------ | ---------- | ---------- | ---------- |
| 弹层 | Popover / `<dialog>` | Invoker + `closedby` | 自制 div 遮罩 |
| 动画 | CSS transition / animation | 滚动驱动、View Transitions | JS 逐帧改 `top` |
| 布局 | Grid / Flex / 容器查询 | `@scope`、`if()` | 固定像素 hack |
| 表单 | 原生控件 + 约束校验 | Customizable Select | 全量自绘控件 |
| 存储 | localStorage（小）/ IndexedDB | OPFS | Cookie 存大数据 |
| 计算 | 主线程小计算 | Web Worker / WebGPU | 主线程跑大循环 |
| 实时 | SSE / WebSocket | WebTransport | 轮询 1s |
| 离线 | Service Worker + Cache | Background Sync | 只靠 localStorage |

### 3.4 社区采用信号

State of HTML 2025 调查（约 2.1 万受访者）显示，使用率最高的能力仍是「稳定的基础设施」：内联 SVG 87.3%、`<canvas>` 73.4%、`loading="lazy"` 70.8%、`<details>` 65.5%、`<dialog>` 52.8%、Custom Elements 52.6%。[cite:23]

State of CSS 2025 的结论指出：`:has()`、容器查询、`subgrid` 已从「愿望清单」进入「日常实践」，并被列为最受欢迎的特性之一；Baseline 与 Interop 计划降低了早期采用的风险。[cite:24]

组件隔离方面，Scoped Custom Element Registries 允许不同的 Shadow Root 使用各自的元素定义，减少多实例、多版本共存时的命名冲突。[cite:32][cite:33]

这两组信号说明：**组合应以稳定件为主干，领先件做增益**，而不是反过来。

### 3.5 选型四原则

1. **能声明式就不写 JS**：`popover`、`commandfor`、`<details>` 优先。
2. **能 CSS 就不监听滚动**：滚动驱动动画优先于 `scroll` 事件。
3. **能预渲染就不做骨架屏**：Speculation Rules 优先于加载动画。[cite:21]
4. **能降级就不锁死**：任何领先件都要有等价路径。

---

## 四、组合配方库（14 组）

### 配方索引

| # | 名称 | 类型 | 技术数 | JS 成本 | 难度 |
| - | ------ | ------ | -------- | --------- | ------ |
| 01 | 滚动叙事长页 | 视觉 | 4 | 零 | ★★☆ |
| 02 | 跨页无缝转场 | 视觉 | 4 | 低 | ★★★ |
| 03 | 卡片到详情共享元素 | 视觉 | 3 | 低 | ★★☆ |
| 04 | 原生轮播与画廊 | 视觉 | 4 | 零（降级有） | ★★☆ |
| 05 | 零 JS 弹层体系 | 交互 | 4 | 零 | ★★☆ |
| 06 | 悬浮预览卡 | 交互 | 3 | 零 | ★★★ |
| 07 | 可定制表单 | 交互 | 4 | 零 | ★★☆ |
| 08 | 划词上下文工具条 | 交互 | 3 | 中 | ★★★ |
| 09 | 离线数据工作台 | 数据 | 4 | 中 | ★★★★ |
| 10 | 实时指标大屏 | 数据 | 4 | 中 | ★★★★ |
| 11 | 浏览器内 AI 推理 | 数据 | 4 | 高 | ★★★★★ |
| 12 | 可安装离线知识库 | 系统 | 4 | 中 | ★★★ |
| 13 | 多标签页协同 | 系统 | 3 | 中 | ★★★ |
| 14 | 自适应无障碍主题 | 系统 | 4 | 低 | ★★☆ |

---

### 配方 01 · 滚动叙事长页

**一句话**：让滚动位置直接驱动动画，而不是用 JS 监听 `scroll`。

**适用**：品牌长页、年度报告、产品故事、教学课件。
**不适用**：需要精确时间轴编排的复杂动画（改用 WAAPI 或动画库）。

**技术配方**
1. `animation-timeline: view()`：元素进入视口时触发。[cite:17]
2. `animation-timeline: scroll(root block)`：整页进度条。
3. `content-visibility: auto`：跳过屏外区块渲染。[cite:22]
4. `scroll-state(stuck: top)`：吸顶后加阴影。[cite:13]

**结构**

```
[进度条] ──────────────── 100%
[章节 1] 淡入 + 上移
[章节 2] 图片视差
[章节 3] 数字滚动
[章节 4] 卡片交错（sibling-index）
```

**核心实现**

```css
/* ① 入场：元素进入视口 10% 开始，35% 完成 */
.reveal {
  animation: fade-up linear both;
  animation-timeline: view();
  animation-range: entry 10% cover 35%;
}
@keyframes fade-up {
  from { opacity: 0; translate: 0 24px; }
  to   { opacity: 1; translate: 0 0; }
}

/* ② 全页进度条 */
.progress {
  transform-origin: 0 50%;
  animation: grow linear;
  animation-timeline: scroll(root block);
}
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* ③ 长页跳渲染 */
.chapter { content-visibility: auto; contain-intrinsic-size: 800px; }

/* ④ 吸顶阴影 */
.site-header { position: sticky; top: 0; container-type: scroll-state; }
@container scroll-state(stuck: top) {
  .site-header { box-shadow: var(--shadow-md); }
}

@media (prefers-reduced-motion: reduce) {
  .reveal, .progress { animation: none; }
}
```

**社区案例**
- CSS-Tricks《Bringing Back Parallax With Scroll-Driven CSS Animations》给出 `view()` 与 `scroll()` 的完整视差写法。[cite:17]
- WebKit《A guide to Scroll-driven Animations with just CSS》提供 Safari 26 的实现与注意事项。[cite:18]

**验收指标**
- 滚动帧率 ≥ 50 FPS；无 `scroll` 事件监听。
- 首屏 LCP 不受动画影响；`content-visibility` 区块跳渲染生效。
- `prefers-reduced-motion` 下动画全部关闭。

**降级**
- 不支持 `animation-timeline` 时，动画不执行，内容保持可见（`both` + 初始不透明）。
- 进度条降级为静态装饰，不阻塞阅读。

**变异玩法**
1. 章节标题用 `sibling-index()` 做交错延迟（Chrome 138+）。[cite:16]
2. 用 `scroll-state` 做「滚动方向感知」的隐藏/显示顶栏。
3. 把进度条换成 `view-transition-name`，跨页保持连续性。

---

### 配方 02 · 跨页无缝转场

**一句话**：两行 CSS 让多页站点获得原生 App 式转场。

**适用**：文档站、官网、电商列表→详情、课程章节。
**不适用**：强依赖复杂状态机的 SPA（用同文档转场更稳）。

**技术配方**
1. `@view-transition { navigation: auto; }`：开启跨文档转场。[cite:8]
2. `view-transition-name`：标记跨页保持的元素（页头、Logo）。[cite:5]
3. Speculation Rules：预渲染大概率点击的下一页。[cite:21]
4. `pageswap` / `pagereveal`：在转场前后做数据准备。[cite:5]

**核心实现**

```css
/* 两个页面都要写 */
@view-transition { navigation: auto; }

.site-header { view-transition-name: site-header; }
.hero-title  { view-transition-name: hero-title; }

::view-transition-old(root) { animation: fade-out 0.2s ease both; }
::view-transition-new(root) { animation: fade-in 0.25s ease both; }
@keyframes fade-out { to { opacity: 0; } }
@keyframes fade-in { from { opacity: 0; } }
```

```html
<!-- 预渲染：只对高概率链接生效 -->
<script type="speculationrules">
{
  "prerender": [{
    "where": { "href_matches": "/docs/*" },
    "eagerness": "moderate"
  }]
}
</script>
```

```javascript
// 转场前保存滚动位置，转场后恢复（可选）
window.addEventListener('pageswap', function (e) {
  if (e.viewTransition) sessionStorage.setItem('vt-scroll', String(scrollY));
});
window.addEventListener('pagereveal', function () {
  var y = sessionStorage.getItem('vt-scroll');
  if (y) scrollTo(0, +y);
});
```

**社区案例**
- Bramus 维护的 View Transitions 示例站提供 15+ 个可运行 Demo（分页、堆栈导航、资料页、视频放大）。[cite:5]
- Monrif 通过预渲染与 bfcache 将 LCP 降低 17.9%，互动率提升 8.9%。[cite:21]

**验收指标**
- 转场时长 180–300ms；无白屏闪烁。
- 转场期间不阻塞输入；返回键可正常回退。
- 预渲染不触发重复统计（需在 `pagereveal` 判断 `navigation.activation`）。

**降级**
- 不支持时退化为普通跳转，不报错。
- 预渲染需服务端允许、避免带副作用请求。

**变异玩法**
1. 用 `view-transition-class` 批量控制卡片转场。[cite:5]
2. 圆形揭示：`clip-path` + 自定义 `::view-transition-*` 动画。
3. 元素级转场（Chrome 147+）让局部列表独立过渡。[cite:9]

---

### 配方 03 · 卡片到详情共享元素

**一句话**：让同一张卡片在列表与详情之间「飞过去」。

**适用**：商品、作品集、文章列表、图片墙。
**不适用**：同屏多个相同元素且无法唯一命名的场景。

**技术配方**
1. `document.startViewTransition()` 包裹 DOM 变更。[cite:6]
2. 列表卡片与详情头图使用同名 `view-transition-name`。
3. `view-transition-class` 控制时长与缓动。
4. 异步数据先 `await` 再更新 DOM，避免转场拍到空态。

**核心实现**

```javascript
async function openDetail(id) {
  var data = await fetch('/api/item/' + id).then(function (r) { return r.json(); });
  if (!document.startViewTransition) return renderDetail(data);
  document.startViewTransition(function () { renderDetail(data); });
}
```

```css
.card[data-id="42"] { view-transition-name: item-42; }
.detail-hero        { view-transition-name: item-42; }

::view-transition-group(item-42) { animation-duration: 0.28s; }
::view-transition-old(item-42)   { animation: fade-out 0.18s ease both; }
::view-transition-new(item-42)   { animation: fade-in 0.22s ease both; }
```

**社区案例**
- Smashing Magazine 的「Moving Highlight 导航」用 View Transition 自动补间位置与尺寸，省去手算坐标。[cite:19]
- Smashing 的「Top-Layer Entries」展示了 `@starting-style` 与 `allow-discrete` 如何让弹层进入/退出有动画。[cite:20]

**验收指标**
- 转场 250–320ms；元素位置连续，无跳变。
- 详情数据加载失败时回退为普通渲染，不卡死。
- 连续快速点击不产生叠加转场（用 `transition.skipTransition()` 或节流）。

**降级**
- 无 API 时直接渲染详情；滚动位置保持不变。

**变异玩法**
1. 图片墙 → 全屏查看器，转场中保持图片比例。
2. 列表排序时用 `view-transition-name: match-element` 自动匹配。[cite:5]
3. 转场期间显示骨架，但需固定尺寸避免 CLS。

---

### 配方 04 · 原生轮播与画廊

**一句话**：用 CSS 滚动吸附 + 原生标记，替代轮播库。

**适用**：商品图集、案例画廊、引导页。
**不适用**：需要自动播放 + 复杂时间轴的广告位。

**技术配方**
1. `scroll-snap-type` + `scroll-snap-align`：吸附。
2. `::scroll-marker-group` / `::scroll-marker`：原生圆点。[cite:1]
3. `scroll-target-group`：高亮当前项。
4. `scroll-state(snapped: x)`：吸附态样式。[cite:13]

**核心实现**

```css
.carousel {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;
  anchor-name: --carousel;
}
.slide { flex: 0 0 82%; scroll-snap-align: center; }
.slide img { width: 100%; height: 100%; object-fit: cover; }

/* 原生圆点（Chromium 领先） */
.carousel::scroll-marker-group {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}
.slide::scroll-marker {
  content: '';
  width: 8px; height: 8px;
  border-radius: 50%;
  background: var(--border-hover);
}
.slide::scroll-marker:target-current { background: var(--accent-v); }

/* 吸附态：当前卡片放大 */
.slide { container-type: scroll-state; }
@container scroll-state(snapped: x) {
  .slide { outline: 2px solid var(--accent-v); }
}
```

**社区案例**
- CSS Wrapped 2025 将 `::scroll-marker/button()` 与 `scroll-target-group` 列为「可定制组件」重点。[cite:1]
- Chrome 135 发布说明记录了 `::column` 与滚动相关伪元素的推进。[cite:37]

**验收指标**
- 触摸滑动顺畅；键盘左右键可切换。
- 当前项有可感知的非颜色提示（描边/缩放/文案）。
- 无 JS 时仍可横向滚动浏览。

**降级**
- 用 `@supports selector(::scroll-marker)` 检测；不支持时由 JS 渲染圆点。
- 不支持的浏览器隐藏圆点但不影响内容。

**变异玩法**
1. 3D 封面流：`transform: perspective()` + 吸附。
2. 视频画廊：`preload="metadata"` + 进入视口再播放（`IntersectionObserver`）。
3. 用 `view-transition-name` 做轮播项 → 全屏的连续转场。

---

### 配方 05 · 零 JS 弹层体系

**一句话**：用 HTML 属性完成「打开对话框、轻关闭、弹层切换」，JS 只处理业务。

**适用**：设置面板、确认框、菜单、引导、移动端抽屉。
**不适用**：需要复杂拖拽/多级联动的浮层。

**技术配方**
1. `<dialog>` + `showModal` 语义与焦点管理。
2. `commandfor` / `command`：按钮直接控制目标。[cite:1]
3. `popover` + `popovertarget`：非模态层。
4. `@starting-style` + `transition-behavior: allow-discrete`：进入/退出动画。[cite:20]

**核心实现**

```html
<button commandfor="confirm" command="show-modal">删除</button>

<dialog id="confirm" closedby="any">
  <h2>确认删除？</h2>
  <p>此操作不可撤销。</p>
  <form method="dialog">
    <button value="cancel">取消</button>
    <button value="ok" class="danger">删除</button>
  </form>
</dialog>

<button popovertarget="menu">更多</button>
<div id="menu" popover>
  <button>导出</button>
  <button>分享</button>
</div>
```

```css
dialog, [popover] {
  opacity: 0;
  translate: 0 8px;
  transition:
    opacity 0.2s ease,
    translate 0.2s ease,
    overlay 0.2s allow-discrete,
    display 0.2s allow-discrete;
}
dialog[open], :popover-open { opacity: 1; translate: 0 0; }

@starting-style {
  dialog[open], :popover-open { opacity: 0; translate: 0 8px; }
}
```

**社区案例**
- Chrome 的 Invoker Commands Demo 演示了零 JS 打开 dialog 与 popover。[cite:29]
- Smashing 的顶层动画文章详细解释了 `@starting-style` 与离散过渡。[cite:20]

**验收指标**
- 打开后焦点进入弹层，Esc 关闭并焦点归还。
- 背景滚动锁定；关闭后恢复。
- 动画在 `prefers-reduced-motion` 下关闭。

**降级**
- 不支持 `commandfor` 时用 `onclick` 调 `showModal()`（约 10 行）。
- 不支持 `closedby` 时监听 backdrop 点击关闭。

**变异玩法**
1. 移动端抽屉：`<dialog>` + `translate` + 手势关闭。
2. 多级菜单：`popover="hint"` + 锚点定位。
3. 命令式确认：`dialog.returnValue` 驱动后续流程。

---

### 配方 06 · 悬浮预览卡

**一句话**：悬停/聚焦即预览，点击才跳转；不写鼠标事件。

**适用**：用户名片、链接预览、商品速览、术语解释。
**不适用**：触屏为主且无长按习惯的场景（需提供点击入口）。

**技术配方**
1. `interestfor`：悬停、聚焦、长按触发。[cite:11]
2. `popover="hint"`：不关闭其他浮层。[cite:1]
3. CSS Anchor Positioning：自动跟随、翻转。[cite:36]
4. `@position-try`：空间不足时换边。

**核心实现**

```html
<button class="user" interestfor="card-42" popovertarget="card-42">张经理</button>

<div id="card-42" popover="hint" class="hovercard">
  <img src="avatar.jpg" alt="" width="40" height="40">
  <strong>张经理</strong>
  <p>华东区 · 负责 12 家门店</p>
</div>
```

```css
.user {
  anchor-name: --user-42;
  border: 0; background: none; color: var(--accent-c); cursor: pointer;
}
.hovercard {
  position-anchor: --user-42;
  position-area: block-end span-inline-end;
  margin-block: 8px;
  width: max-content;
  max-width: 280px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
}
@position-try --flip-above {
  position-area: block-start span-inline-end;
}
.hovercard { position-try-fallbacks: --flip-above; }
```

> Chrome 144 起，锚点定位在解析 `anchor()` / `anchor-size()` 时会使用变换后的锚点边界框，带 `transform` 的触发器也能正确对齐。[cite:38]

**社区案例**
- Chrome Modern Web Guidance 的 Hovercard 指南给出 `interestfor` + `popover="hint"` 的标准组合。[cite:12]
- Chrome 142 发布说明记录了 Interest Invokers 的行为与可用性。[cite:11]

**验收指标**
- 悬停 300ms 内出现，移出 200ms 内消失；键盘聚焦同样触发。
- 屏幕边缘自动翻转，不遮挡触发器。
- 触屏用户可通过点击打开同一内容。

**降级**
- 用 `mouseenter` / `focusin` + 手动定位；或用 `<details>` 折叠。
- 不支持锚点定位时用 `position: fixed` + `getBoundingClientRect()`。

**变异玩法**
1. 术语表：正文关键词 → 释义卡。
2. 链接预览：`<a>` 上同时挂 `interestfor` 与 `popovertarget`，实现「悬停预览、点击跳转」。[cite:1]
3. 教学引导：首次进入时用 hint popover 指向关键按钮。

---

### 配方 07 · 可定制表单

**一句话**：保留原生 `<select>` 的可访问性，同时完全控制外观。

**适用**：带图标的国家/语言选择、带头像的人员选择、主题选择器。
**不适用**：需要多选 + 搜索的复杂选择器（仍需自定义组件）。

**技术配方**
1. `appearance: base-select` 开启可定制模式。[cite:26]
2. `::picker(select)` 定制下拉层。
3. `<selectedcontent>` 让按钮显示选中项内容。
4. `:user-valid` / `:user-invalid` 做校验反馈。

**核心实现**

```html
<select class="picker" name="member">
  <button>
    <selectedcontent></selectedcontent>
  </button>
  <option value="a">
    <img src="a.png" alt="" width="20" height="20"> 张经理
  </option>
  <option value="b">
    <img src="b.png" alt="" width="20" height="20"> 李经理
  </option>
</select>
```

```css
.picker,
.picker::picker(select) { appearance: base-select; }

.picker {
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 8px 12px;
  background: var(--surface);
  color: var(--text);
}
.picker::picker(select) {
  background: var(--bg2);
  border: 1px solid var(--border-hover);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-lg);
}
.picker option { padding: 8px 10px; }
.picker option:checked { color: var(--accent-v); }

input:user-invalid { border-color: var(--accent-r); }
input:user-valid { border-color: var(--accent-e); }
```

**社区案例**
- Chrome 的可定制 select 文章与 OpenUI 解释器给出完整能力边界。[cite:26][cite:27]
- CodePen 的 select 示例合集展示了图标、头像、多行内容的组合。[cite:28]

**验收指标**
- 键盘可完整操作（上下键、Enter、Esc、类型搜索）。
- 读屏能朗读选项文本与选中态。
- 下拉层不被父容器裁剪，自动翻转。

**降级**
- `@supports (appearance: base-select)` 检测；不支持时保留原生样式。
- 不把交互元素放进 `<option>`（链接、按钮不允许）。

**变异玩法**
1. 主题选择器：选项内放色块 + 名称。
2. 人员选择：选项内放头像 + 姓名 + 角色。
3. 与 `popover` 结合做筛选面板。

---

### 配方 08 · 划词上下文工具条

**一句话**：选中文字后，工具条贴着选区出现，操作后原地反馈。

**适用**：阅读器、文档站、笔记工具、代码片段分享。
**不适用**：移动端长文（系统选择菜单已足够）。

**技术配方**
1. `selectionchange` + `Range.getBoundingClientRect()` 获取选区。
2. `popover` 承载工具条，避免层级与焦点问题。
3. `@starting-style` 做出现动画。
4. `Clipboard API` / `navigator.share` 执行操作。

**核心实现**

```javascript
var bar = document.querySelector('#selbar');
var lastRect = null;

document.addEventListener('selectionchange', function () {
  var sel = getSelection();
  if (!sel || sel.isCollapsed || !sel.toString().trim()) {
    if (bar.matches(':popover-open')) bar.hidePopover();
    return;
  }
  var rect = sel.getRangeAt(0).getBoundingClientRect();
  lastRect = rect;
  bar.style.setProperty('--x', (rect.left + rect.width / 2) + 'px');
  bar.style.setProperty('--y', rect.top + 'px');
  if (!bar.matches(':popover-open')) bar.showPopover();
});

document.querySelector('#copyBtn').addEventListener('click', async function () {
  await navigator.clipboard.writeText(getSelection().toString());
  this.textContent = '已复制';
  setTimeout(function () { this.textContent = '复制'; }.bind(this), 1200);
});
```

```css
#selbar {
  position: fixed;
  left: var(--x, 0);
  top: var(--y, 0);
  translate: -50% -100%;
  margin: 0 0 10px;
  display: flex;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--border-hover);
  border-radius: var(--radius-sm);
  background: var(--bg2);
  box-shadow: var(--shadow-lg);
}
#selbar:popover-open { animation: pop 0.16s ease both; }
@keyframes pop {
  from { opacity: 0; scale: 0.96; }
  to   { opacity: 1; scale: 1; }
}
```

**社区案例**
- Chrome 的 Popover API 基线公告说明了顶层渲染与轻关闭的行为。[cite:10]
- Smashing 的顶层动画文章可用于工具条进出场。[cite:20]

**验收指标**
- 选区变化时工具条跟随，不遮挡选中文字。
- 滚动、窗口尺寸变化时重新定位或关闭。
- 复制失败有提示；不静默失败。

**降级**
- 不支持 Popover 时用绝对定位 div + `hidden` 切换。
- 不支持 Clipboard 时回退 `document.execCommand('copy')`。

**变异玩法**
1. 划词高亮：选区保存为笔记，刷新后恢复。
2. 划词翻译：调用 API，结果在工具条下方展开。
3. 代码块「复制 + 分享 + 运行」三连。

---

### 配方 09 · 离线数据工作台

**一句话**：拖入 CSV，浏览器内解析、入库、筛选、导出，全程不联网。

**适用**：门店报表、巡检记录、教学成绩、离线盘点。
**不适用**：需要多人实时协作写同一份数据的场景。

**技术配方**
1. `File` / `File.text()` / `ReadableStream`：读取大文件。
2. Web Worker：解析与聚合，避免主线程卡顿。
3. IndexedDB：结构化存储与分页读取。
4. 虚拟滚动：万级行只渲染可视区。

**核心实现**

```javascript
/* 主线程：接收文件，交给 Worker */
var worker = new Worker('parse-worker.js');
worker.onmessage = async function (e) {
  await saveRows(e.data.rows);
  renderFirstPage();
};
document.querySelector('#file').addEventListener('change', function (e) {
  if (e.target.files[0]) worker.postMessage({ file: e.target.files[0] });
});
```

```javascript
/* parse-worker.js */
self.onmessage = async function (e) {
  var text = await e.data.file.text();
  var lines = text.trim().split(/\r?\n/);
  var head = lines.shift().split(',');
  var rows = lines.map(function (line) {
    var cols = line.split(',');
    var obj = {};
    head.forEach(function (h, i) { obj[h.trim()] = (cols[i] || '').trim(); });
    return obj;
  });
  self.postMessage({ rows: rows });
};
```

```javascript
/* IndexedDB 批量写入 */
function saveRows(rows) {
  return openDB('yyc3-data', 'rows').then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction('rows', 'readwrite');
      var store = tx.objectStore('rows');
      store.clear();
      rows.forEach(function (r) { store.put(r); });
      tx.oncomplete = resolve;
      tx.onerror = function () { reject(tx.error); };
    });
  });
}
```

**社区案例**
- State of HTML 2025 显示 `loading="lazy"` 使用率 70.8%，说明「按需加载」已是共识。[cite:23]
- `content-visibility` 的官方示例将渲染时间从 232ms 降到 30ms（约 7 倍），适合长列表。[cite:22]

**验收指标**
- 10 万行 CSV 导入时主线程无 >100ms 长任务。
- 首屏渲染 ≤ 1.5s；滚动 FPS ≥ 50。
- 刷新后数据仍在；可一键清空。

**降级**
- 无 Worker 时主线程分片解析（`setTimeout` 切片）。
- IndexedDB 不可用时降级内存数组 + 导出提醒。

**变异玩法**
1. 增量导入：按主键 upsert，不整表清空。
2. OPFS 存放大文件，IndexedDB 只存索引。
3. 与 HUB 联动：每个报表登记为一个入口。

---

### 配方 10 · 实时指标大屏

**一句话**：服务端推送 + Worker 计算 + Canvas 绘制，主线程只负责交互。

**适用**：门店实时营收、设备状态、活动监控、课程进度。
**不适用**：数据量小且更新低频的报表。

**技术配方**
1. SSE（`EventSource`）单向推送；或 WebSocket 双向。
2. Web Worker 做聚合与异常检测。
3. Canvas / OffscreenCanvas 绘制大屏。[cite:22]
4. `visibilitychange` 暂停后台刷新。

**核心实现**

```javascript
var es = new EventSource('/api/metrics');
es.onmessage = function (e) {
  var metric = JSON.parse(e.data);
  worker.postMessage(metric);
};
es.onerror = function () {
  es.close();
  setTimeout(connect, 3000); // 简单退避
};

document.addEventListener('visibilitychange', function () {
  if (document.hidden) es.close();
  else connect();
});
```

```javascript
/* Worker 内绘制 OffscreenCanvas */
var canvas, ctx;
self.onmessage = function (e) {
  if (e.data.canvas) {
    canvas = e.data.canvas;
    ctx = canvas.getContext('2d');
    return;
  }
  draw(e.data);
};
function draw(metric) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // 绘制折线 / 柱状 / 仪表
}
```

```javascript
/* 主线程移交画布 */
var off = canvas.transferControlToOffscreen();
worker.postMessage({ canvas: off }, [off]);
```

**社区案例**
- Monrif 的预渲染与 bfcache 案例说明「减少导航等待」对互动率的直接价值。[cite:21]
- web.dev 的 `content-visibility` 文章展示了跳渲染对大页面首屏的收益。[cite:22]

**验收指标**
- 更新频率 1–5s 时，主线程帧率 ≥ 50 FPS。
- 页面隐藏时停止轮询/连接，恢复时重连。
- 断线有明确状态提示，不显示过期数据为实时。

**降级**
- 无 SSE 时改用 `fetch` 轮询（间隔 ≥ 5s）。
- 无 OffscreenCanvas 时主线程 Canvas 绘制，降低采样点数。

**变异玩法**
1. 异常高亮：Z-Score > 2.5 时脉冲提示（配文字）。
2. 多店切换：`BroadcastChannel` 同步筛选条件。
3. 大屏投屏：全屏 + `screen.orientation.lock()`（如可用）。

---

### 配方 11 · 浏览器内 AI 推理

**一句话**：模型在本地跑，数据不出浏览器；服务端只做兜底。

**适用**：隐私敏感的文本分类、摘要、语义搜索、离线问答。
**不适用**：大参数模型、需要高并发的生产推理。

**技术配方**
1. 特性检测：`navigator.gpu`。[cite:31]
2. Web Worker 内加载模型与推理，主线程只收发消息。
3. Cache API 缓存模型权重，避免重复下载。
4. 服务端兜底：WebGPU 不可用或内存不足时切 API。

**核心实现**

```javascript
async function canRunLocal() {
  if (!navigator.gpu) return false;
  var adapter = await navigator.gpu.requestAdapter();
  if (!adapter) return false;
  var device = await adapter.requestDevice();
  return !!device;
}

async function summarize(text) {
  if (!(await canRunLocal())) return fetchSummary(text); // 服务端兜底
  return new Promise(function (resolve) {
    var w = new Worker('ai-worker.js', { type: 'module' });
    w.onmessage = function (e) { resolve(e.data.text); w.terminate(); };
    w.postMessage({ text: text });
  });
}
```

```javascript
/* ai-worker.js：示例写法，按实际模型库调整 */
import { pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3';

let pipe;
self.onmessage = async function (e) {
  pipe = pipe || await pipeline('summarization', 'Xenova/distilbart-cnn-6-6');
  var out = await pipe(e.data.text, { max_length: 120 });
  self.postMessage({ text: out[0].summary_text });
};
```

**社区案例**
- 2026 年 WebGPU 已在 Chrome、Safari 26、Firefox 141+（Windows）等平台稳定，跨平台仍需按目标用户核验。[cite:31]
- Chrome 的 Modern Web Guidance 提供了渐进增强式的 UI 行为指南，可作为 AI 入口的交互参考。[cite:12]

**验收指标**
- 首次模型加载有进度与取消；失败有明确原因。
- 推理期间界面不卡顿；可中断。
- 隐私声明清晰：本地推理 vs 上传服务端。

**降级**
- 无 WebGPU → WASM 后端（更慢）→ 服务端 API。
- 模型过大 → 换小模型或仅做关键词检索。

**变异玩法**
1. 本地语义搜索：Embedding + IndexedDB 向量。
2. 图片分类：`getUserMedia` + 本地视觉模型。
3. 语音摘要：Web Speech API + 本地摘要。

---

### 配方 12 · 可安装离线知识库

**一句话**：把单文件 HTML 站点变成可安装、可离线、可深链的知识库。

**适用**：培训手册、制度库、现场作业指导、离线课程。
**不适用**：内容每日高频更新的新闻站。

**技术配方**
1. `manifest.webmanifest`：安装信息。
2. Service Worker：App Shell 缓存 + 导航兜底。
3. Cache API：静态资源版本化。
4. IndexedDB：用户笔记与进度。

**核心实现**

```json
{
  "name": "YYC³ 离线知识库",
  "short_name": "YYC³ KB",
  "start_url": "./",
  "display": "standalone",
  "background_color": "#0a0a0f",
  "theme_color": "#8b5cf6",
  "icons": [
    { "src": "icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

```javascript
/* sw.js */
var CACHE = 'yyc3-kb-v1';
var SHELL = ['./', './index.html', './app.css', './app.js'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (e) {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(function () {
      return caches.match('./index.html');
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (hit) {
    return hit || fetch(e.request);
  }));
});
```

**社区案例**
- web.dev 的 PWA 与 Service Worker 指南是官方基线来源；State of HTML 2025 显示离线/懒加载能力已被广泛采用。[cite:23]
- Monrif 的 bfcache 与预渲染实践说明「让返回瞬间完成」对体验的价值。[cite:21]

**验收指标**
- 断网后仍可打开首页与已缓存章节。
- 新版本发布后提示刷新，不出现新旧资源混用。
- 安装入口可发现；卸载后缓存清理。

**降级**
- 不支持 SW 时按普通网页使用，数据仍在 IndexedDB。
- 缓存失败不阻塞页面加载。

**变异玩法**
1. 文件处理：注册 `.md` 打开方式（File Handling API，按支持情况）。
2. 后台同步：离线笔记联网后自动上传。
3. 多语言：按 `navigator.language` 选择内容包。

---

### 配方 13 · 多标签页协同

**一句话**：同一应用开多个标签，状态只允许一个「主控」，其余跟随。

**适用**：长任务进度、登录态同步、播放器控制、看板筛选。
**不适用**：需要强一致的协同编辑（需 CRDT/服务端）。

**技术配方**
1. `BroadcastChannel`：同源标签广播。
2. Web Locks API：选主，避免重复任务。
3. `storage` 事件：兜底同步。
4. `Page Visibility`：后台标签降频。

**核心实现**

```javascript
var bc = new BroadcastChannel('yyc3-sync');

/* 选主：只有一个标签执行轮询/写入 */
navigator.locks.request('yyc3-leader', { ifAvailable: true }, async function (lock) {
  if (!lock) {
    bc.onmessage = function (e) { applyState(e.data); };
    return;
  }
  startProducer(function (state) {
    bc.postMessage({ type: 'state', payload: state });
  });
  await new Promise(function () {}); // 持续持有
});
```

```javascript
/* 兜底：localStorage 跨标签事件 */
window.addEventListener('storage', function (e) {
  if (e.key === 'yyc3:state') applyState(JSON.parse(e.newValue));
});
```

**社区案例**
- Chrome 的 Web Locks 与 BroadcastChannel 文档是标准实现依据；社区实践文章常以「单写多读」模式控制多标签。[cite:25]
- 浏览器的 `Page Visibility` 与 bfcache 行为在多篇性能案例中被强调。[cite:21]

**验收指标**
- 任意时刻仅一个标签执行写任务。
- 主控关闭后 1s 内自动重新选主。
- 状态同步延迟 < 300ms；无回环广播。

**降级**
- 无 Web Locks 时用 `localStorage` 时间戳选举。
- 无 BroadcastChannel 时用 `storage` 事件。

**变异玩法**
1. 播放器：一个标签播放，其他标签同步进度。
2. 登录态：退出登录广播全标签跳转。
3. 导入任务：主控标签处理，其他显示进度。

---

### 配方 14 · 自适应无障碍主题

**一句话**：主题不只是深浅色，而是对用户偏好、对比度、动效、强制色的全面响应。

**适用**：所有面向公众的页面。
**不适用**：无。

**技术配方**
1. `prefers-color-scheme` / `prefers-contrast` / `prefers-reduced-motion` / `forced-colors`。
2. `:has()` 让父级感知子级状态。
3. 容器查询做组件级自适应。
4. 逻辑属性（`margin-inline`、`padding-block`）支持 RTL。

**核心实现**

```css
/* ① 跟随系统主题（无 JS 也能用） */
@media (prefers-color-scheme: light) {
  :root:not(.dark-locked) {
    --bg: #f5f5f0;
    --text: #1a1a2e;
  }
}

/* ② 高对比 */
@media (prefers-contrast: more) {
  :root { --border: currentColor; --text2: var(--text); }
}

/* ③ 降低动效 */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* ④ 强制色（Windows 高对比） */
@media (forced-colors: active) {
  .card { border: 1px solid CanvasText; }
  .icon { forced-color-adjust: auto; }
}

/* ⑤ 父级感知子级 */
.card:has(.badge.danger) { border-color: var(--accent-r); }

/* ⑥ 组件级容器查询 */
.card-wrap { container-type: inline-size; }
@container (min-width: 480px) {
  .card { flex-direction: row; }
}

/* ⑦ 逻辑属性 */
.article { margin-inline: auto; padding-block: var(--space-6); }
```

**社区案例**
- State of HTML 2025 中，Landmark 元素使用率 96.7%、`tabindex` 88.2%，说明语义与键盘可达性已是主流实践。[cite:23]
- State of CSS 2025 指出 `:has()` 与容器查询已成为日常工具。[cite:24]

**验收指标**
- 键盘可完成所有核心任务；焦点可见。
- 200% 缩放无横向滚动；文字不被截断。
- 高对比/强制色模式下信息不丢失。
- 读屏可朗读状态变化（`aria-live`）。

**降级**
- 不支持 `:has()` 时用服务端/JS 添加类名。
- 不支持容器查询时用媒体查询兜底。

**变异玩法**
1. 主题编辑器：用户选色后写入 `yyc3:theme:custom:v1`。
2. 阅读模式：隐藏导航、放大字号、限制行宽。
3. 色盲友好：为图表增加纹理/标记，不只靠颜色。

---

## 五、编排与工程化

### 5.1 组合冲突矩阵

| 组合 | 冲突点 | 处理 |
| ------ | -------- | ------ |
| 滚动驱动动画 + View Transitions | 转场期间滚动位置重置 | 转场前保存 `scrollY`，`pagereveal` 恢复 |
| 跨页转场 + 预渲染 | 预渲染触发统计/请求副作用 | `pagereveal` 判断激活状态；预渲染请求保持幂等 |
| Popover + 自制遮罩 | 顶层与 z-index 混用 | 统一用顶层 API，禁用 `z-index: 9999` |
| 锚点定位 + 滚动容器 | 锚点被裁剪 | 用 `position-try-fallbacks` + 顶层渲染 |
| 长列表 + 动画 | 重排导致掉帧 | 虚拟滚动 + `content-visibility` + `contain` |
| 多标签写 + 本地存储 | 写入竞争 | Web Locks 选主，单写多读 |
| WebGPU + 首屏 | 模型加载阻塞 | Worker 加载 + 进度 + 服务端兜底 |

### 5.2 性能预算（按配方分配）

| 配方 | JS 预算 | 动画预算 | 首屏目标 | 关键指标 |
| ------ | --------- | ---------- | ---------- | ---------- |
| 01 滚动叙事 | 0KB | 60 FPS | ≤1.5s | 长任务 0 |
| 02 跨页转场 | <10KB | 180–300ms | ≤1.2s（预渲染） | LCP / INP |
| 03 共享元素 | <8KB | 250–320ms | ≤1.5s | CLS ≈ 0 |
| 04 轮播 | 0KB | 60 FPS | ≤1.5s | 滑动流畅度 |
| 05 弹层 | 0KB | 200ms | 无影响 | 焦点恢复 |
| 06 悬浮卡 | 0KB | 160ms | 无影响 | 定位稳定 |
| 07 定制表单 | 0KB | 0 | 无影响 | 键盘可用 |
| 08 划词工具条 | <6KB | 160ms | 无影响 | 选区跟随 |
| 09 离线工作台 | <40KB | 60 FPS | ≤1.5s | 导入长任务 |
| 10 实时大屏 | <30KB | 60 FPS | ≤1.5s | 帧率 / 断线恢复 |
| 11 本地 AI | 按模型 | 进度可见 | ≤2.0s | 首token / 内存 |
| 12 PWA | <15KB | — | ≤1.5s | 离线可用 |
| 13 多标签 | <8KB | — | 无影响 | 选主时延 |
| 14 无障碍主题 | 0KB | — | 无影响 | 对比度 / 键盘 |

### 5.3 特性检测模板

```javascript
var FEATURES = {
  viewTransition: 'startViewTransition' in document,
  crossDocVT: CSS.supports('selector(:view-transition)'),
  scrollTimeline: CSS.supports('animation-timeline: view()'),
  anchor: CSS.supports('anchor-name: --a'),
  popover: 'showPopover' in HTMLElement.prototype,
  invoker: 'commandForElement' in HTMLButtonElement.prototype,
  container: CSS.supports('container-type: inline-size'),
  webgpu: !!navigator.gpu
};

function enhance(name, ok, fallback) {
  if (FEATURES[name]) return ok();
  if (fallback) return fallback();
}
```

> **注意**：`CSS.supports('selector(::scroll-marker)')` 这类选择器检测在不同引擎的实现可能不一致，最终以实际渲染与交互测试为准。

### 5.4 降级矩阵

| 能力 | 一级方案 | 二级方案 | 三级方案 |
| ------ | ---------- | ---------- | ---------- |
| 转场 | 跨文档 VT | 同文档 VT | 普通跳转 |
| 滚动动画 | `animation-timeline` | IntersectionObserver + class | 直接显示 |
| 弹层 | Popover / dialog | 自制层 + 焦点管理 | 独立页面 |
| 表单 | 可定制 select | 原生 select | 文本框 + 校验 |
| 存储 | IndexedDB | localStorage | 内存（提示导出） |
| 实时 | SSE | 轮询 | 手动刷新 |
| AI | WebGPU | WASM | 服务端 API |

### 5.5 质量门禁

| 门禁 | 阈值 | 工具 |
| ------ | ------ | ------ |
| 控制台错误 | 0 | 浏览器 DevTools |
| 首屏 LCP | ≤2.5s（4G） | Lighthouse / WebPageTest |
| INP | ≤200ms | CrUX / RUM |
| CLS | ≤0.1 | Lighthouse |
| 无障碍 | Axe 0 critical | axe-core |
| 键盘 | 核心任务全可达 | 手动走查 |
| 对比度 | 正文 ≥4.5:1 | `contrast()` / 插件 |
| 降级 | 关闭 JS 仍可读 | 手动走查 |

### 5.6 测试清单

- **视觉回归**：截图对比 375 / 768 / 1440 三档。
- **交互脚本**：打开弹层 → Esc → 焦点回归；滚动 → 进度条；导入 → 刷新 → 数据仍在。
- **弱网**：Slow 3G 下首屏与转场。
- **旧浏览器**：关闭增强能力，验证降级路径。
- **无障碍**：键盘 + 读屏 + 高对比。

---

## 六、社区案例拆解

### 6.1 CSS Wrapped 2025：22 项能力的「年度地图」

Chrome DevRel 将 2025 年的 22 项 CSS/UI 能力分为三组：可定制组件、下一代交互、工程体验优化。[cite:1] 其中与组合最相关的是：

| 分组 | 代表能力 | 组合价值 |
| ------ | ---------- | ---------- |
| 可定制组件 | Invoker Commands、Customizable Select、`::scroll-marker`、锚点容器查询 | 用声明式替代组件库 |
| 下一代交互 | Interest Invokers、`popover=hint`、滚动状态查询 | 悬浮预览、贴边 UI |
| 工程体验 | `text-box`、`if()`、`sibling-index()`、gap decorations | 排版与条件样式更简洁 |

**可复用点**：把「组件」理解为「HTML 原语 + CSS 状态 + 少量 JS」，而不是引入一个组件库。
**局限**：多项能力仍是 Limited Availability，必须做特性检测与降级。[cite:25]

### 6.2 View Transitions Demo Suite：15+ 个可运行范式

Bramus 维护的示例站覆盖分页、堆栈导航、资料页、卡片增删、视频放大、圆形揭示等场景，并标注了每个 Demo 的浏览器版本要求。[cite:5]

**关键数据**：
- 同文档转场：Chrome 111+ / Safari 18+ / Firefox 144+。
- 跨文档转场：Chrome 126+ / Safari 18.2+。
- 元素级转场：Chrome 147+。[cite:9]

官方还提供 View Transitions Feature Explorer，可逐项查看 SPA / MPA / 类型 / 预渲染等子能力的支持情况。[cite:30]

**可复用点**：直接借用「共享元素 + 方向感」的交互模型；用 `view-transition-class` 批量控制。
**局限**：跨文档转场对同源、预渲染、统计去重有额外要求。

### 6.3 Monrif：预渲染把 LCP 降了 17.9%

Monrif 在桌面与移动端部署 Speculation Rules 预渲染，只对匹配选择器的高概率链接生效，同时利用 bfcache；结果是互动率提升 8.9%，LCP 降低 17.9%。[cite:21]

**可复用点**：预渲染要「窄范围、可撤销、幂等」；先小流量实验，再扩大选择器。
**局限**：预渲染会消耗流量与内存，需避免登录态、结算页等副作用页面。

### 6.4 content-visibility：232ms → 30ms

web.dev 的示例把长文章分块应用 `content-visibility: auto`，初始渲染从 232ms 降到 30ms（约 7 倍）。[cite:22]

**可复用点**：长页、文档、商品列表优先使用；配合 `contain-intrinsic-size` 控制滚动条抖动。
**局限**：屏外内容不参与查找（浏览器查找）、打印与锚点定位需额外处理。

### 6.5 Smashing：用 View Transition 做「移动高亮」

文章用 `document.startViewTransition()` 自动补间导航高亮块的位置与尺寸，省去手算坐标与 resize 监听。[cite:19]

**可复用点**：任何「一个高亮块在多个目标间移动」的 UI 都适用（Tab、分段控件、侧边栏）。
**局限**：快速连续点击需跳过进行中的转场，避免动画排队。

### 6.6 Smashing：顶层元素的进出场动画

文章组合 `@starting-style` 与 `transition-behavior: allow-discrete`，让 `display: none` 与顶层元素也能平滑过渡。[cite:20]

**可复用点**：所有 dialog / popover / toast 的进出场统一使用这一套。
**局限**：需要理解离散过渡的时序，否则会出现「闪一下」。

### 6.7 State of HTML / State of CSS：采用信号

| 信号 | 数据 | 含义 |
| ------ | ------ | ------ |
| 内联 SVG 使用率 | 87.3% | 图标与图形仍是基础能力[cite:23] |
| `<canvas>` 使用率 | 73.4% | 高性能绘制仍是刚需[cite:23] |
| `loading="lazy"` | 70.8% | 懒加载已成默认[cite:23] |
| `<details>` | 65.5% | 原生折叠仍被低估[cite:23] |
| `<dialog>` | 52.8% | 原生弹层仍有增长空间[cite:23] |
| Custom Elements | 52.6% | 组件化仍在扩散[cite:23] |
| `:has()` / 容器查询 / subgrid | 最受欢迎 | 已进入日常实践[cite:24] |

**结论**：组合应以这些「高采用、低风险」的能力为主干，领先能力做增强。

### 6.8 社区案例共性

1. **少 JS**：能用 HTML/CSS 声明式表达的，不写事件监听。
2. **渐进增强**：先保证 L0 可用，再叠加动效与转场。
3. **可测量**：每个案例都给出 LCP、帧率、互动率等指标。
4. **有边界**：明确写出不支持时的行为，而不是假设全部支持。

---

## 七、教学法：12 课时与考核

### 7.1 学习目标（Bloom 分类）

| 层级 | 目标 | 可观察行为 |
| ------ | ------ | ---------- |
| 记忆 | 说出 10 项核心能力及用途 | 课堂口头测验 |
| 理解 | 解释组合为什么有效 | 画出依赖图 |
| 应用 | 按配方复现 3 个组合 | 代码可运行 |
| 分析 | 定位组合冲突并解决 | 冲突修复记录 |
| 评价 | 按验收指标评审他人作品 | 评审表 |
| 创造 | 设计新组合并交付 | Capstone |

### 7.2 12 课时安排（每课时 90 分钟）

| 课时 | 主题 | 讲解 | 练习 | 交付物 |
| ------ | ------ | ------ | ------ | -------- |
| 1 | 组合思维与技术地形 | 三维模型、Baseline | 能力矩阵填空 | 选型表 |
| 2 | 语义 HTML 与渐进增强 | L0/L1/L2 | 关闭 JS 走查 | 降级清单 |
| 3 | 滚动叙事 | `view()` / `scroll()` | 复现配方 01 | 长页 Demo |
| 4 | View Transitions | 同文档 / 跨文档 | 复现配方 02/03 | 转场 Demo |
| 5 | 原生轮播与滚动状态 | 吸附、`::scroll-marker` | 复现配方 04 | 画廊 Demo |
| 6 | 声明式弹层 | Popover、Dialog、Invoker | 复现配方 05 | 弹层套件 |
| 7 | 悬浮与锚点 | Interest、Anchor | 复现配方 06 | 预览卡 |
| 8 | 表单与校验 | 可定制 select、`:user-valid` | 复现配方 07 | 表单页 |
| 9 | 离线数据 | IndexedDB、Worker | 复现配方 09 | 导入工作台 |
| 10 | 实时与可视化 | SSE、Canvas、Worker | 复现配方 10 | 大屏 Demo |
| 11 | PWA 与多标签 | SW、Locks、Broadcast | 复现配方 12/13 | 离线应用 |
| 12 | 评审与复盘 | Rubric | 互评 + 答辩 | 评审报告 |

### 7.3 练习题库

**基础（L1）**
1. 用 `@view-transition` 给两页站点加转场，并保证返回正常。
2. 用 `popover` 实现一个菜单，Esc 可关闭。
3. 用 `content-visibility` 优化一篇长文。
4. 用容器查询让卡片在 480px 时横排。

**进阶（L2）**
5. 为配方 01 增加 `prefers-reduced-motion` 降级。
6. 为配方 05 写出不支持 `commandfor` 时的 JS 兜底。
7. 为配方 09 增加「导入去重 + 进度提示」。
8. 用 Web Locks 让多标签只允许一个标签轮询。

**挑战（L3）**
9. 设计「滚动叙事 + 共享元素转场」的组合，并解决滚动位置冲突。
10. 设计「离线工作台 + 本地 AI 摘要」的组合，写出降级链。
11. 设计「原生轮播 + 悬浮预览 + 划词工具条」的阅读器组合。
12. 为任一配方写一份 1 页 ADR（架构决策记录），包含取舍与替代方案。

### 7.4 Capstone（三选一）

| 项目 | 要求 | 必用配方 | 验收 |
| ------ | ------ | ---------- | ------ |
| **A 品牌叙事站** | 3 页以上，跨页转场，滚动叙事 | 01 + 02 + 14 | LCP ≤2.5s，转场无白屏 |
| **B 离线数据工作台** | CSV 导入、筛选、导出、刷新保留 | 09 + 12 | 10 万行无长任务，断网可用 |
| **C 实时教学看板** | SSE 推送、Canvas 图表、异常提示 | 10 + 13 + 14 | 60 FPS，断线恢复，键盘可用 |

### 7.5 评分 Rubric（100 分）

| 维度 | 分值 | 评分点 |
| ------ | ------ | -------- |
| 功能完整 | 30 | 核心任务闭环，异常有处理 |
| 体验与动效 | 25 | 转场/动画自然，无突兀；焦点管理正确 |
| 性能 | 20 | LCP / INP / CLS 达标，无长任务 |
| 无障碍 | 15 | 键盘、读屏、对比度、降级 |
| 代码质量 | 10 | 语义化、可读、无硬编码、可维护 |

**一票否决**：控制台报错、核心任务必须鼠标、无降级导致不可用。

### 7.6 20 条常见误区

1. 把 Limited Availability 能力当基座。
2. 用 `div` 模拟 button，丢失键盘与读屏。
3. 用 `z-index: 9999` 对抗顶层元素。
4. 转场中同步请求数据，导致白屏。
5. 预渲染登录页/结算页，产生副作用。
6. 用 `scroll` 事件驱动动画，导致掉帧。
7. 只做动画，不做 `prefers-reduced-motion`。
8. 用颜色单独表达状态。
9. 弹层打开后不锁定背景滚动。
10. 关闭弹层后不归还焦点。
11. 用 `innerHTML` 拼接用户输入。
12. 在 `<option>` 里放链接或按钮。
13. 把大数据放 `localStorage`。
14. 在主线程解析 10 万行 CSV。
15. 实时页面隐藏后仍高频请求。
16. 离线缓存不版本化，新旧资源混用。
17. 多标签同时写同一份数据。
18. 悬浮卡只支持鼠标，触屏无入口。
19. 只看 Chrome，忽略 Safari/Firefox。
20. 没有验收指标，凭感觉交付。

---

## 八、落地路线与附录

### 8.1 单文件还是多文件

| 条件 | 选择 | 理由 |
| ------ | ------ | ------ |
| 可邮件传输、离线演示、≤800KB | 单文件 | 零依赖、零构建 |
| 多页站点、需要跨页转场 | 多文件 + 共享 CSS/JS | 预渲染与缓存更有效 |
| 数据量大、需要更新 | 多文件 + 外置 JSON | 避免 HTML 膨胀 |
| 团队协作 | 多文件 + 构建 | 可维护性优先 |

### 8.2 推荐目录

```
yyc3-playbook/
├── index.html
├── assets/
│   ├── tokens.css          ← 设计令牌
│   ├── icons.svg           ← 图标 symbol
│   └── app.js              ← 渐进增强入口
├── recipes/
│   ├── 01-scroll-story.html
│   ├── 02-view-transition.html
│   └── ...
├── sw.js
├── manifest.webmanifest
└── README.md
```

### 8.3 90 天落地路线

| 阶段 | 时间 | 目标 | 交付 |
| ------ | ------ | ------ | ------ |
| P1 基础 | Day 1–30 | 令牌、语义结构、L0 可用 | 3 个静态页 |
| P2 增强 | Day 31–60 | 配方 01–08 落地 | 6 个组合 Demo |
| P3 数据 | Day 61–75 | 配方 09–11 | 离线工作台 + 大屏 |
| P4 系统 | Day 76–90 | 配方 12–14 + 评审 | PWA + 评审报告 |

### 8.4 与设计规范 / HUB 的衔接

1. 所有配方复用《YYC³ HTML 设计指导文档 v2.1》的令牌、图标、主题与可访问性基线。
2. 每个 Demo 登记到 `YYC3-HTML-HUB.html`，填写名称与路径即可形成课程导航。
3. 深链使用 `#/page/{id}`，课程页面使用 `?from=hub` 标记来源。
4. 主题键统一 `yyc3:theme`，业务键统一 `yyc3:{domain}:{key}:v1`。

### 附录 A：能力速查

| 想做什么 | 先试 | 再增强 | 兜底 |
| ------ | ------ | ------ | ------ |
| 滚动动画 | CSS `animation-timeline` | `scroll-state` | IntersectionObserver |
| 页面转场 | `@view-transition` | 预渲染 + 共享元素 | 普通跳转 |
| 弹层 | `popover` / `<dialog>` | Invoker / `closedby` | 自制层 |
| 悬浮预览 | `interestfor` + hint | 锚点定位 | mouseenter |
| 下拉定制 | `appearance: base-select` | `<selectedcontent>` | 原生 select |
| 列表性能 | `content-visibility` | 虚拟滚动 | 分页 |
| 本地存储 | IndexedDB | OPFS | 内存 + 导出 |
| 本地计算 | Web Worker | WebGPU | 服务端 |
| 实时 | SSE | WebSocket | 轮询 |
| 离线 | Service Worker | Background Sync | 普通网页 |
| 多标签 | Web Locks | BroadcastChannel | storage 事件 |
| 无障碍 | 语义 HTML | `prefers-*` / `:has()` | 类名切换 |

### 附录 B：组合选择决策树

```
需要「动」吗？
├─ 是 → 动效由滚动驱动？ → 是 → 配方 01
│                        └ 否 → 状态切换？ → 是 → 配方 02 / 03
└─ 否 → 需要「层」吗？ → 是 → 配方 05 / 06
         └ 否 → 需要「数据」吗？ → 是 → 离线？ → 是 → 配方 09 / 12
                                              └ 否 → 实时？ → 是 → 配方 10
                                                     └ 否 → AI？ → 是 → 配方 11
                  └ 否 → 需要「表单/阅读」？ → 是 → 配方 07 / 08
```

### 附录 C：术语表

| 术语 | 含义 |
| ------ | ------ |
| Baseline | 主流浏览器最新版本均支持的特性状态 |
| Limited Availability | 仅部分浏览器支持，需降级 |
| View Transition | 两次 DOM 状态之间的过渡动画 |
| Scroll-driven Animation | 由滚动进度驱动的 CSS 动画 |
| Anchor Positioning | 元素相对锚点自动定位 |
| Invoker Commands | 用 HTML 属性触发目标元素行为 |
| Interest Invoker | 悬停/聚焦/长按触发目标 |
| Progressive Enhancement | 先保证基础可用，再叠加增强 |
| App Shell | PWA 的离线外壳 |
| Web Locks | 跨标签的互斥锁 |

### 附录 D：参考来源

- [cite:1] [CSS Wrapped 2025](https://chrome.dev/css-wrapped-2025/)
- [cite:2] [CSS Wrapped 2025 · Chrome for Developers](https://developer.chrome.com/blog/css-wrapped-2025)
- [cite:3] [Baseline 2025 · web.dev](https://web.dev/baseline/2025)
- [cite:4] [New to the web platform in December 2025 · web.dev](https://web.dev/blog/web-platform-12-2025)
- [cite:5] [View Transitions Demos](https://view-transitions.chrome.dev/)
- [cite:6] [View Transition API · MDN](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- [cite:7] [Announcing Interop 2026 · WebKit](https://webkit.org/blog/17818/announcing-interop-2026/)
- [cite:8] [@view-transition · MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition)
- [cite:9] [Element-scoped View Transitions · Chrome for Developers](https://developer.chrome.com/blog/element-scoped-view-transitions)
- [cite:10] [Popover API is now Baseline · web.dev](https://web.dev/blog/popover-api)
- [cite:11] [New in Chrome 142 · Interest Invokers](https://developer.chrome.com/blog/new-in-chrome-142)
- [cite:12] [Build an interactive hovercard · Chrome Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/hovercard)
- [cite:13] [CSS scroll-state() · Chrome for Developers](https://developer.chrome.com/blog/css-scroll-state-queries)
- [cite:14] [container-type · MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-type)
- [cite:15] [New in Chrome 137 · CSS if()](https://developer.chrome.com/blog/new-in-chrome-137)
- [cite:16] [sibling-index() · MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/sibling-index)
- [cite:17] [Bringing Back Parallax With Scroll-Driven CSS Animations · CSS-Tricks](https://css-tricks.com/bringing-back-parallax-with-scroll-driven-css-animations/)
- [cite:18] [A guide to Scroll-driven Animations with just CSS · WebKit](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)
- [cite:19] [Creating The “Moving Highlight” Navigation Bar · Smashing Magazine](https://smashingmagazine.com/2025/06/creating-moving-highlight-navigation-bar-javascript-css/)
- [cite:20] [Transitioning Top-Layer Entries And The Display Property In CSS · Smashing Magazine](https://smashingmagazine.com/2025/01/transitioning-top-layer-entries-display-property-css/)
- [cite:21] [Monrif CWV case study · web.dev](https://web.dev/case-studies/monrif-cwv)
- [cite:22] [content-visibility · web.dev](https://web.dev/articles/content-visibility)
- [cite:23] [State of HTML 2025 · Features](https://2025.stateofhtml.com/en-US/features/)
- [cite:24] [State of CSS 2025 · Conclusion](https://2025.stateofcss.com/en-US/conclusion/)
- [cite:25] [CSS Wrapped 2025 browser support · mCSS](https://mcss.dev/blog/css-wrapped-2025-browser-support/)
- [cite:26] [A customizable select · Chrome for Developers](https://developer.chrome.com/blog/a-customizable-select)
- [cite:27] [Customizable Select · OpenUI](https://open-ui.org/components/customizableselect/)
- [cite:28] [Customizable select CodePen collection](https://codepen.io/collection/BNZjPe)
- [cite:29] [Invoker Commands Demo · CodePen](https://codepen.io/web-dot-dev/pen/pvyVyYK)
- [cite:30] [View Transitions Feature Explorer · CodePen](https://codepen.io/web-dot-dev/pen/EaPbbgx)
- [cite:31] [Frontier Web APIs 2026 · Utsubo](https://www.utsubo.com/blog/frontier-web-apis-2026-production-ready)
- [cite:32] [Using custom elements · MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements)
- [cite:33] [HTML Standard · Scoped custom element registries](https://html.spec.whatwg.org/multipage/custom-elements.html#upgrades)
- [cite:34] [animation-timeline scroll() · MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/scroll)
- [cite:35] [Now You Can Use · Baseline reference](https://nowyoucanuse.com/)
- [cite:36] [anchor-name · MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/anchor-name)
- [cite:37] [Chrome 135 release notes](https://developer.chrome.com/release-notes/135)
- [cite:38] [Chrome 144 beta · anchor positioning with transforms](https://developer.chrome.com/blog/chrome-144-beta)
- [cite:39] [What's new in web UI · Chrome for Developers](https://developer.chrome.com/blog/new-in-web-ui-io26)

### 附录 E：变更历史

| 版本 | 日期 | 变更 | 作者 |
| ------ | ------ | ------ | ------ |
| v1.0.0 | 2026-11-27 | 首版：14 组配方、编排方法、社区案例、12 课时教学法 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
