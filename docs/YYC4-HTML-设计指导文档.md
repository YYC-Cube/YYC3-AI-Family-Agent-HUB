# YYC³ HTML 设计指导文档

> **版本**: v2.1
> **基于**: DGX-SPARK-HUB.html / DGX-SPARK-HUB-OFFLINE.html / YYC3-管理思维-智能一体化转型.html / HTML-技术核心项分析指导.html
> **v2.0 新增**: 大数据 HTML 核心技术 · 强量化设计高级功能 · 技术演进路线 · 多页面衔接枢纽（HUB）规范
> **v2.1 新增**: 功能组件统一图标模块 · 扩展设计令牌 · 主题与品牌定制规范（借鉴《YYC³ 自定义主题设计》）
> **配套产物**: `YYC3-HTML-HUB.html`（可自定义添加页面/按钮的多页面跳转枢纽，零依赖单文件）
> **定位**: YYC³ 全系 HTML 应用的统一设计规范（Design System）
> **作者**: YanYuCloudCube™ — 言启象限 · 语枢未来

---

## 一、设计哲学

### 1.1 核心理念

```
                    ┌──────────────────────────────────────────┐
                    │      YYC³ 设计哲学 · 六维统一（v2.0）        │
                    └───────────────────┬──────────────────────┘
                                        │
          ┌─────────────┬───────────────┼───────────────┬────────────┬────────────┐
          ▼             ▼               ▼               ▼            ▼            ▼
    ┌──────────┐ ┌──────────┐   ┌──────────┐   ┌──────────┐ ┌──────────┐ ┌──────────┐
    │  暗色优先  │ │ 数据驱动  │   │ 交互闭环  │   │ 单文件架构 │ │ 移动适配  │ │ 枢纽互联  │
    │Dark First│ │Data Driven│   │Interactive│   │Single File│ │Responsive│ │Hub Linked│
    └──────────┘ └──────────┘   └──────────┘   └──────────┘ └──────────┘ └──────────┘
```

| 原则 | 说明 | 实现体现 |
| ------ | ------ | ---------- |
| **暗色优先** | 深色背景为默认主题，提供沉浸式视觉体验；浅色为可切换备选 | `--bg: #0a0a0f` 为默认，`.light` 类切换 |
| **数据驱动** | 所有内容由 JS 数据结构渲染，HTML 仅作为骨架容器 | `GUIDES[]` / `DIMENSIONS[]` / `PAGES[]` 数据数组驱动渲染 |
| **交互闭环** | 每个元素都有明确的交互反馈：hover、click、progress、state | 卡片悬浮、步骤折叠、进度追踪、主题切换 |
| **单文件架构** | CSS + HTML + JS 全部内联在一个 `.html` 文件中，零依赖零构建 | 无外部 CDN、无 npm、无构建步骤 |
| **移动适配** | 768px 断点自动切换布局，侧边栏折叠、网格自适应 | `@media (max-width: 768px)` |
| **枢纽互联** | 每个页面都可被枢纽登记、可从枢纽直达、可回跳枢纽，形成可导航的页面网络 | `YYC3-HTML-HUB.html` + `PAGES[]` 注册表 + `#/page/{id}` 深链 |

### 1.2 视觉语言

```
色彩体系
┌─────────────────────────────────────────────────────────────┐
│  主色    --accent-v  #8b5cf6  紫色 (Violet)     品牌/强调/激活  │
│  副色    --accent-c  #06b6d4  青色 (Cyan)       链接/信息/提示  │
│  成功    --accent-e  #22c55e  绿色 (Emerald)    完成/正常/通过  │
│  警告    --accent-o  #f59e0b  橙色 (Orange)     警告/中等难度   │
│  危险    --accent-r  #ef4444  红色 (Red)        错误/高难度/删除 │
│  粉色    --accent-p  #ec4899  粉色 (Pink)       创意/多媒体     │
└─────────────────────────────────────────────────────────────┘

层级体系（暗色模式）
┌─────────────────────────────────────────────────────────────┐
│  --bg        #0a0a0f    页面背景（最深）                       │
│  --bg2       #12121a    侧边栏/顶栏背景                         │
│  --bg3       #1a1a2e    卡片/Hero 渐变背景                      │
│  --surface   rgba(255,255,255,0.03)  卡片表面（微透明白）        │
│  --border    rgba(255,255,255,0.08)  边框（微透明白）           │
│  --text      #f1f1f6    主文字（高对比白）                      │
│  --text2     rgba(255,255,255,0.65)  次要文字                   │
│  --text3     rgba(255,255,255,0.35)  辅助/占位文字               │
└─────────────────────────────────────────────────────────────┘
```

---

## 二、CSS 变量规范

### 2.1 完整变量清单

```css
:root {
  /* ═══ 背景 ═══ */
  --bg: #0a0a0f;              /* 页面背景 */
  --bg2: #12121a;             /* 次级背景（侧边栏/顶栏） */
  --bg3: #1a1a2e;             /* 三级背景（渐变/Hero） */

  /* ═══ 表面与边框 ═══ */
  --surface: rgba(255, 255, 255, 0.03);       /* 卡片表面 */
  --surface-hover: rgba(255, 255, 255, 0.06);  /* 卡片悬浮 */
  --border: rgba(255, 255, 255, 0.08);         /* 默认边框 */
  --border-hover: rgba(255, 255, 255, 0.15);   /* 悬浮边框 */

  /* ═══ 文字 ═══ */
  --text: #f1f1f6;                         /* 主文字 */
  --text2: rgba(255, 255, 255, 0.65);      /* 次要文字 */
  --text3: rgba(255, 255, 255, 0.35);      /* 辅助文字 */

  /* ═══ 强调色 ═══ */
  --accent-v: #8b5cf6;   /* 紫色 — 品牌主色 */
  --accent-c: #06b6d4;   /* 青色 — 信息/链接 */
  --accent-e: #22c55e;   /* 绿色 — 成功/完成 */
  --accent-r: #ef4444;   /* 红色 — 错误/危险 */
  --accent-o: #f59e0b;   /* 橙色 — 警告/中等 */
  --accent-p: #ec4899;   /* 粉色 — 创意/多媒体 */

  /* ═══ 圆角 ═══ */
  --radius: 14px;        /* 大圆角（卡片/Hero） */
  --radius-sm: 8px;      /* 小圆角（按钮/输入框/标签） */

  /* ═══ 阴影 ═══ */
  --shadow: 0 4px 24px rgba(0, 0, 0, 0.3);  /* 暗色阴影 */
  /* 浅色模式: 0 4px 24px rgba(0, 0, 0, 0.08) */

  /* ═══ 字体 ═══ */
  --font: -apple-system, BlinkMacSystemFont, 'Segoe UI',
          'PingFang SC', 'Microsoft YaHei', sans-serif;
  --font-mono: 'SF Mono', 'Fira Code', 'Cascadia Code',
               'JetBrains Mono', 'Consolas', monospace;
}
```

### 2.2 浅色主题覆写

```css
.light {
  --bg: #f5f5f0;
  --bg2: #e8e8e3;
  --bg3: #ddd;
  --surface: rgba(0, 0, 0, 0.02);
  --surface-hover: rgba(0, 0, 0, 0.05);
  --border: rgba(0, 0, 0, 0.08);
  --border-hover: rgba(0, 0, 0, 0.15);
  --text: #1a1a2e;
  --text2: rgba(0, 0, 0, 0.55);
  --text3: rgba(0, 0, 0, 0.3);
  --shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
}
```

### 2.3 主题切换 JS

```javascript
function toggleTheme() {
  var isLight = document.documentElement.classList.toggle('light');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
}
function initTheme() {
  if (localStorage.getItem('theme') === 'light') toggleTheme();
}
initTheme(); // 页面加载时立即执行，避免闪烁
```

> **关键**：`initTheme()` 在 `<style>` 之后、`<body>` 之前内联执行，防止主题闪烁（FOUC）。

### 2.4 扩展令牌（借鉴自定义主题系统）

> 来源：《YYC³ 自定义主题设计》的「字体 / 布局 / 颜色 / 品牌」四套体系，按单文件零依赖原则裁剪，只保留可直接落地的部分。

```css
:root {
  /* ═══ 间距阶（4 的倍数） ═══ */
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;  --space-4: 16px;
  --space-5: 20px;  --space-6: 24px;  --space-8: 32px;  --space-10: 40px;
  --space-12: 48px;

  /* ═══ 圆角阶 ═══ */
  --radius-xs: 4px;      /* 徽标 / 小标签 */
  --radius-sm: 8px;      /* 按钮 / 输入框 */
  --radius-md: 12px;     /* 卡片（新页面优先） */
  --radius-lg: 16px;     /* 弹窗 / 大容器 */
  --radius-xl: 24px;     /* 特大容器 */
  --radius-full: 9999px; /* 头像 / 圆点 / 胶囊 */
  /* --radius: 14px 为 v1 卡片旧别名，新代码请用 --radius-md */

  /* ═══ 字号阶 ═══ */
  --fs-xs: 12px;   --fs-sm: 14px;  --fs-base: 16px; --fs-lg: 18px;
  --fs-xl: 20px;   --fs-2xl: 24px; --fs-3xl: 30px;
  --fw-regular: 400; --fw-medium: 500; --fw-semibold: 600; --fw-bold: 700;

  /* ═══ 阴影阶（暗色默认） ═══ */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.20);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.25);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.28);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.32);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.36);

  /* ═══ 图标尺寸阶（见 §4.5 / §十五） ═══ */
  --icon-xs: 14px;  --icon-sm: 16px;  --icon-md: 18px;
  --icon-lg: 24px;  --icon-xl: 32px;
  --icon-btn: 34px;       /* 图标按钮视觉尺寸 */
  --icon-tap: 44px;       /* 移动端最小点击热区 */
}
.light {
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.10);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.12);
}
```

| 借鉴项 | 原方案 | 本规范落地 |
| ------ | ------ | ---------- |
| OKLch 语义色 | 设计期用 OKLch 精确调色 | 设计期可用 `oklch()`，交付写 HEX；语义仍走 `--accent-*` |
| 字体三级 + 字号阶 | Inter / Segoe / system | 保留系统字体栈，新增 `--fs-*` / `--fw-*` 阶 |
| 间距 / 圆角 / 阴影阶 | 5–12 级 | 4px 基准，圆角 6 级，阴影 5 级 |
| 品牌元素 | Logo / 标语 / 标题 / 版权 | 统一 `BRANDING` 对象（见 §15.8） |
| 主题 JSON + 版本 | 导入导出 + IndexedDB 版本 | `yyc3:theme:custom:v1`，最多 50 个快照 |
| 对比度检测 | WCAG AA/AAA | 内置 `contrast()` 函数（见 §15.9） |

> **不采用**：React / Zustand / 字体上传等构建期能力——单文件 HTML 以「零依赖、可邮件传输」为第一约束。

---

## 三、布局架构

### 3.1 三段式布局

```
┌──────────┬──────────────────────────────────────────┐
│          │  ┌─ Topbar (sticky, blur) ──────────────┐ │
│  Sidebar │  │ ☰  标题 · 副标题     🔍 ⏰ 📤 ⬆⬇ ↻ 🌙 │ │
│  (fixed) │  └──────────────────────────────────────┘ │
│  280px   │                                            │
│          │  ┌─ Content (max-width) ────────────────┐ │
│  ┌──────┐│  │                                       │ │
│  │Logo  ││  │  Hero / Dashboard                     │ │
│  ├──────┤│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ │ │
│  │Search││  │  │  Card   │ │  Card   │ │  Card   │ │ │
│  ├──────┤│  │  └─────────┘ └─────────┘ └─────────┘ │ │
│  │Progr.││  │  ┌─────────┐ ┌─────────┐             │ │
│  ├──────┤│  │  │  Card   │ │  Card   │             │ │
│  │  Nav ││  │  └─────────┘ └─────────┘             │ │
│  │      ││  │                                       │ │
│  │ Group││  │  Guide Detail (条件显示)               │ │
│  │ Group││  │                                       │ │
│  │ Group││  └───────────────────────────────────────┘ │
│  └──────┘│                                            │
└──────────┴──────────────────────────────────────────┘
```

### 3.2 关键布局规则

| 组件 | 规则 | CSS 实现 |
| ------ | ------ | ---------- |
| `.app` | flex 容器，`min-height: 100vh` | `display: flex` |
| `.sidebar` | 固定定位，280px 宽，可折叠 | `position: fixed; width: 280px; transition: transform 0.3s` |
| `.main` | 左边距 = 侧边栏宽度，可展开 | `margin-left: 280px; transition: margin-left 0.3s` |
| `.topbar` | sticky 定位，毛玻璃背景 | `position: sticky; backdrop-filter: blur(16px)` |
| `.content` / `.dashboard` | 最大宽度居中 | `max-width: 1400px; margin: 0 auto` |
| `.card-grid` | CSS Grid 自适应 | `grid-template-columns: repeat(auto-fill, minmax(320px, 1fr))` |

### 3.3 移动端断点

```css
@media (max-width: 768px) {
  .sidebar { transform: translateX(-100%); }     /* 默认隐藏 */
  .sidebar.show { transform: translateX(0); }    /* 汉堡按钮展开 */
  .main { margin-left: 0; }                      /* 全宽 */
  .topbar-search { display: block; }             /* 显示顶栏搜索 */
  .card-grid { grid-template-columns: 1fr; }     /* 单列 */
}
```

---

## 四、核心组件规范

### 4.1 卡片（Card）

```
┌─────────────────────────────────────────┐
│ ▔▔▔▔▔▔▔▔▔ ← gc-bar（顶部彩色条 3px）      │
│                                         │
│  ┌────┐  标题文本                  ◯    │  ← gc-head（图标+标题+勾选）
│  │icon│  ⭐⭐ 中等 · ⏱ 20 min            │  ← gc-meta（难度标签+时长）
│  └────┘                                 │
│                                         │
│  描述文本，最多两行截断...                  │  ← gc-desc（-webkit-line-clamp: 2）
│                                         │
│  [tag1] [tag2] [tag3]                   │  ← gc-tags（前置条件标签）
│                                         │
│  ⚡ 操作步骤                             │  ← gc-steps（步骤预览）
│  ① 步骤一  ② 步骤二  ③ 步骤三  查看全部→   │
│                                         │
└─────────────────────────────────────────┘
```

**CSS 关键属性**：

```css
.guide-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);        /* 14px */
  padding: 18px;
  transition: all 0.25s ease;
  animation: fadeUp 0.4s ease both;    /* 入场动画 */
}
.guide-card:hover {
  transform: translateY(-2px);          /* 上浮 2px */
  border-color: var(--border-hover);
  box-shadow: var(--shadow);
}
```

### 4.2 步骤详情（Guide Detail）

```
← 返回操作中心

┌─────────────────────────────────────────┐
│  ┌────┐                                  │
│  │icon│  指南标题                         │  ← gd-hero
│  └────┘  描述文本                         │
│          📂 分类 · ⭐ 难度 · ⏱ 时长        │
└─────────────────────────────────────────┘

📊 进度  ████████░░░░░░░░  8/12 步 (67%)    ← gd-progress

📋 前置条件                                ← gd-prereq
  • 条件一
  • 条件二

┌─────────────────────────────────────────┐
│ ① 步骤标题                    ⏱ 5 min  ▶ │  ← step-head（可折叠）
│                                         │
│  步骤内容文本...                          │  ← step-body
│                                         │
│  ┌─ code-block ───────────────────────┐ │  ← 代码块（可复制）
│  │ bash                        📋 复制 │ │
│  │ docker run --gpus all ...          │ │
│  └─────────────────────────────────────┘ │
│                                         │
│  ⚠️ 警告内容                            │  ← step-warning
│  💡 提示内容                             │  ← step-tip
└─────────────────────────────────────────┘
```

### 4.3 难度标签色彩

| 难度 | 色彩 | 背景 | CSS |
| ------ | ------ | ------ | ----- |
| ⭐ 简单 (easy) | `#22c55e` | `rgba(34,197,94,0.12)` | `.gc-tag.easy` |
| ⭐⭐ 中等 (medium) | `#f59e0b` | `rgba(245,158,11,0.12)` | `.gc-tag.medium` |
| ⭐⭐⭐ 高 (hard) | `#ef4444` | `rgba(239,68,68,0.12)` | `.gc-tag.hard` |

### 4.4 代码块

```css
.code-block {
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--border);
}
.code-hdr {
  display: flex;
  justify-content: space-between;
  padding: 6px 12px;
  background: var(--bg2);
}
.code-block pre {
  padding: 12px 14px;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.6;
  background: var(--bg);
}
```

**复制功能**：点击 `📋 复制` 按钮 → `navigator.clipboard.writeText()` → 按钮变为 `✅ 已复制` → 2 秒后恢复。

### 4.5 功能组件 · 统一图标模块（速览）

> 完整规范见 §十五。核心一句话：**功能控件用线性 SVG，内容表达用 emoji；同一语义只允许一个图标。**

| 维度 | 规范 |
| ------ | ------ |
| 画布 | `24 × 24` 视图框，`stroke-width: 1.75`，圆头圆角连接，`fill: none` |
| 颜色 | 一律 `stroke="currentColor"`，随父级 `color` 变化，禁止在 SVG 内写死色值 |
| 尺寸 | 行内 14 / 紧凑按钮 16 / 默认 18 / 导航 24 / 空态 32 |
| 按钮容器 | 视觉 34×34，`--radius-sm`；移动端点击热区补足 44×44 |
| 状态 | 默认 `--text2` → hover `--text` + `--surface-hover` → 激活 `--accent-v` → 禁用 40% 透明 |
| 语义 | 一个功能只对应一个图标 key，跨页面不得改写（如「导出」永远是 `download`） |
| 无障碍 | 图标按钮必须 `aria-label`；纯装饰图标 `aria-hidden="true"` |
| 禁用 | ✕ 用 emoji 承载删除/危险操作（跨平台字形不一致、不可着色） |

```html
<!-- 图标按钮：可见图标 + 隐藏文案 -->
<button class="icon-btn" aria-label="导出清单" title="导出清单">
  <svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
       stroke-linejoin="round" aria-hidden="true">
    <path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>
  </svg>
</button>
```

```css
.ic { display: inline-block; vertical-align: -0.15em; flex: none; }
.icon-btn {
  width: var(--icon-btn); height: var(--icon-btn);
  display: grid; place-items: center;
  color: var(--text2); background: var(--surface);
  border: 1px solid var(--border); border-radius: var(--radius-sm);
  cursor: pointer; transition: all 0.2s;
}
.icon-btn:hover { color: var(--text); background: var(--surface-hover); border-color: var(--border-hover); }
.icon-btn:focus-visible { outline: 2px solid var(--accent-v); outline-offset: 2px; }
.icon-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.icon-btn.danger:hover { color: var(--accent-r); border-color: rgba(239, 68, 68, 0.4); }
@media (max-width: 768px) { .icon-btn { width: var(--icon-tap); height: var(--icon-tap); } }
```

---

## 五、交互功能矩阵

### 5.1 已实现功能

| 功能 | 触发方式 | 技术实现 | 状态持久化 |
| ------ | ---------- | ---------- | ------------ |
| **主题切换** | 🌙/☀️ 按钮 | `classList.toggle('light')` | `localStorage.theme` |
| **侧边栏折叠** | ☰ 按钮 | `classList.toggle('hidden')` | — |
| **智能搜索** | 搜索框输入 | `smartMatch()` 全/半角模糊匹配 | — |
| **分类筛选** | 筛选按钮 | `filterByCategory()` | — |
| **步骤折叠** | 点击步骤标题 | `classList.toggle('open')` | `localStorage.step-open-{id}-{n}` |
| **步骤完成** | 点击步骤编号 | `toggleStepDone()` | `localStorage.step-done-{id}-{n}` |
| **指南完成** | 卡片勾选圆 | `toggleDone()` | `localStorage.guide-done-{id}` |
| **进度追踪** | 自动计算 | `updateSidebarProgress()` | — |
| **进度导出** | ⬇ 按钮 | `Blob → JSON → download` | 文件下载 |
| **进度导入** | ⬆ 按钮 | `FileReader → JSON → localStorage` | — |
| **进度重置** | ↻ 按钮 | `confirm() → removeAll` | — |
| **步骤预览** | "查看全部 N 步" | Modal 弹窗 | — |
| **代码复制** | 📋 按钮 | `clipboard.writeText()` | — |
| **Hash 路由** | URL hash 变化 | `#guide-{id}` / `#guide-{id}-step-{n}` | URL |
| **分享页面** | 📤 按钮 | `navigator.share()` / `clipboard` | — |
| **实时时钟** | 自动 | `setInterval(updateClock, 1000)` | — |

### 5.2 搜索算法

```javascript
function smartMatch(text, query) {
  if (!query) return true;
  // 1. 全角→半角归一化
  var norm = s => s.replace(/[\uff01-\uff5e]/g, c =>
    String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\u3000/g, ' ');
  var tn = norm(text.toLowerCase());
  var qn = norm(query.toLowerCase());
  // 2. 逐字符顺序匹配（支持中文字符级、英文词级）
  var pos = 0;
  for (var ch of qn) {
    var idx = tn.indexOf(ch, pos);
    if (idx === -1) {
      if (tn.indexOf(ch) === -1) return false;
      continue;
    }
    pos = idx + 1;
  }
  return true;
}
```

---

## 六、数据结构规范

### 6.1 指南数据（GUIDES）

```javascript
var GUIDES = [
  {
    id: 'g01',              // 唯一标识（用于 localStorage key）
    order: 1,               // 序号（侧边栏显示）
    cat: 'inference',       // 分类 key（对应 getCategoryLabels）
    title: 'vLLM 推理引擎',  // 中文标题
    titleEn: 'vLLM',        // 英文/副标题
    diff: 'medium',         // 'easy' | 'medium' | 'hard'
    time: '20 min',         // 预计时长
    icon: '⚡',             // emoji 图标
    desc: '描述文本',        // 卡片描述（≤100 字）
    prereq: ['Docker'],     // 前置条件数组
    overview: [['端口', '8000']], // 概览键值对
    steps: [                // 步骤数组
      {
        n: 1,               // 步骤编号
        title: '步骤标题',
        time: '5 min',
        content: '步骤说明文本',
        code: [['bash', 'docker run ...']], // [标签, 代码]
        warning: '警告文本',  // 可选
        tip: '提示文本',      // 可选
      }
    ],
    // 或者外部链接型：
    type: 'external',
    externalUrl: 'https://...'
  }
];
```

### 6.2 分类映射

```javascript
function getCategoryLabels() {
  return {
    'cat-key': '🌐 中文标签',  // emoji + 中文名
  };
}
function getCategoryColors() {
  return {
    'cat-key': '#hexcolor',   // 对应卡片顶部条颜色
  };
}
```

---

## 七、动画规范

| 动画 | 触发 | 时长 | CSS |
| ------ | ------ | ------ | ----- |
| 卡片入场 | 页面加载 | 0.4s | `@keyframes fadeUp { opacity:0→1, translateY(10px→0) }` |
| 卡片悬浮 | `:hover` | 0.25s | `transition: all 0.25s ease; transform: translateY(-2px)` |
| 侧边栏滑动 | toggle | 0.3s | `transition: transform 0.3s ease` |
| 进度条填充 | 自动 | 0.6s | `transition: width 0.6s ease` |
| 步骤展开 | click | 0.3s | `transition: max-height 0.3s ease` |
| 脉冲点 | 自动循环 | 2s | `@keyframes pulse-dot { opacity 1→0.3→1 }` |
| Hero 光晕 | 自动循环 | 8s | `@keyframes pulse { opacity 0.5→1→0.5 }` |
| 按钮反馈 | `:hover` | 0.2s | `transition: 0.2s` |

---

## 八、可扩展功能蓝图

### 8.1 短期可扩展（基于现有架构直接添加）

| 功能 | 实现方式 | 复杂度 |
| ------ | ---------- | -------- |
| **书签收藏** | `localStorage.bookmark-{id}` + 卡片星标 | ★☆☆ |
| **暗色/浅色/自动三态** | 新增 `auto` 模式 + `prefers-color-scheme` 媒体查询 | ★☆☆ |
| **多语言切换** | 数据结构新增 `titleEn/descEn` + `lang` 状态切换 | ★★☆ |
| **卡片拖拽排序** | HTML5 Drag API + `localStorage.order` | ★★☆ |
| **步骤评论/笔记** | `localStorage.note-{id}-{n}` + textarea 编辑器 | ★★☆ |
| **快捷键导航** | `keydown` 监听（J/K 上下切换、Enter 打开、Esc 返回） | ★☆☆ |
| **PWA 离线支持** | `manifest.json` + Service Worker（缓存 HTML 自身） | ★★☆ |
| **数据统计图表** | Canvas/SVG 绘制完成率饼图、分类分布柱状图 | ★★☆ |

### 8.2 中期可扩展（需新增组件/模块）

| 功能 | 实现方式 | 复杂度 |
| ------ | ---------- | -------- |
| **全屏阅读模式** | 隐藏侧边栏+顶栏，放大字号，专注内容 | ★★☆ |
| **Markdown 渲染** | 内嵌 `marked.js`（或自写 mini-parser），步骤内容支持 MD 语法 | ★★★ |
| **多用户云同步** | 接入后端 API，`localStorage` 与云端双向同步 | ★★★ |
| **版本对比** | Diff 视图，高亮指南更新内容 | ★★★ |
| **命令终端模拟** | 内嵌 xterm.js，模拟真实终端交互体验 | ★★★ |
| **3D 模型预览** | Three.js 内嵌 3D Viewer（用于 Isaac Sim / Omniverse 内容） | ★★★ |

### 8.3 长期可扩展（架构演进方向）

| 功能 | 实现方式 | 复杂度 |
| ------ | ---------- | -------- |
| **多页面路由** | 从单页 Hash 路由升级为 Multi-Page App | ★★★★ |
| **实时协作** | WebSocket + CRDT，多人同时编辑进度/笔记 | ★★★★ |
| **AI 智能助手** | 集成 NIM API，对话式指南推荐与故障排查 | ★★★★ |
| **插件系统** | 定义插件接口，允许第三方扩展卡片类型/交互 | ★★★★★ |

---

## 九、大数据 HTML 核心技术

> **定位**：单文件 HTML 不止是「展示层」，它可以是浏览器内的轻量数据终端。
> **边界**：浏览器负责「呈现、聚合、交互」，不承担「直连生产库、全量计算、长期存储」。

### 9.1 五段式数据链路

```
  采集            清洗            存储            计算            呈现
┌────────┐    ┌────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ fetch  │ →  │ 归一化  │ →  │ IndexedDB│ →  │ Worker   │ →  │ Canvas   │
│ WS/SSE │    │ 去重/补全│    │ 分页缓存  │    │ 聚合/派生 │    │ SVG/DOM  │
│ 文件导入│    │ 类型转换 │    │ 增量快照  │    │ 指标计算  │    │ 大屏/看板 │
└────────┘    └────────┘    └──────────┘    └──────────┘    └──────────┘
     ▲                                                             │
     └───────────────── 反馈闭环：口径校准 · 异常回查 ────────────────┘
```

| 环节 | 浏览器能力 | 关键约束 | 典型实现 |
| ------ | ---------- | ---------- | ---------- |
| 采集 | `fetch` / `WebSocket` / `EventSource` / `File` / `Clipboard` | 跨域、鉴权、限流 | 后端代理 + Token 短期化 |
| 清洗 | 纯 JS 函数 | 不可阻塞主线程 | 归一化 + 去重 + 值域钳制 |
| 存储 | `localStorage`（≤5MB）/ `IndexedDB`（GB 级）/ 内存 | 容量、序列化成本 | 快照 + 差值合并 |
| 计算 | `Web Worker` + `TypedArray` | 单次任务 ≤ 50ms 切片 | 聚合、分位、异常检测 |
| 呈现 | Canvas 2D / SVG / DOM / CSS | 节点数、重排、像素比 | 虚拟滚动 + 降采样 |

### 9.2 数据接入四通道

```javascript
/* ① 静态内嵌：数据与逻辑分离（最稳，离线可用） */
var raw = JSON.parse(document.getElementById('yyc3-data').textContent);

/* ② fetch：带超时、重试、取消、分页 */
async function fetchJSON(url, opt) {
  opt = opt || {};
  var ctrl = new AbortController();
  var timer = setTimeout(function () { ctrl.abort(); }, opt.timeout || 8000);
  try {
    var res = await fetch(url, {
      signal: ctrl.signal,
      headers: Object.assign({ 'Accept': 'application/json' }, opt.headers || {})
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/* ③ WebSocket：心跳 + 指数退避重连（大屏实时必备） */
function connectStream(url, onMessage) {
  var retry = 0, ws;
  (function open() {
    ws = new WebSocket(url);
    ws.onopen = function () { retry = 0; };
    ws.onmessage = function (e) { onMessage(JSON.parse(e.data)); };
    ws.onclose = function () {
      var wait = Math.min(30000, 1000 * Math.pow(2, retry++));
      setTimeout(open, wait);
    };
  })();
}

/* ④ 文件导入：CSV / JSON，拖拽即用（零依赖解析） */
function parseCSV(text) {
  var rows = [], row = [], cur = '', q = false;
  for (var i = 0; i < text.length; i++) {
    var c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') q = false;
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
    else if (c !== '\r') cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
```

> **三个不要**：不要浏览器直连生产库；不要无鉴权跨域裸 `fetch`；不要一次性拉全量数据（分页 + 懒加载 + 缓存）。

### 9.3 大数据量渲染三件套

| 技术 | 解决什么 | 关键实现 | 适用阈值 |
| ------ | ---------- | ---------- | ---------- |
| **虚拟滚动** | 万级列表 DOM 爆炸 | 只渲染可视区 + 上下留白占位 | 行数 > 500 |
| **分片渲染** | 长任务阻塞主线程 | `requestAnimationFrame` 每帧 ≤ 200 节点 | 单次插入 > 1000 节点 |
| **Web Worker** | 聚合计算卡顿 | 主线程只传「结果」，不传 DOM | 单次计算 > 50ms |

```javascript
/* 虚拟滚动核心：可见窗口 + 占位高度 */
function renderVirtual(container, rows, rowH, renderRow) {
  var viewH = container.clientHeight;
  var start = Math.floor(container.scrollTop / rowH);
  var count = Math.ceil(viewH / rowH) + 2;
  var slice = rows.slice(start, start + count);
  container.style.height = rows.length * rowH + 'px';
  container.innerHTML = '';
  var frag = document.createDocumentFragment();
  slice.forEach(function (r, i) {
    var el = renderRow(r);
    el.style.position = 'absolute';
    el.style.top = (start + i) * rowH + 'px';
    el.style.height = rowH + 'px';
    frag.appendChild(el);
  });
  container.appendChild(frag);
}

/* Worker：聚合计算移出主线程 */
var workerCode = `
self.onmessage = function (e) {
  var rows = e.data.rows, key = e.data.key;
  var map = Object.create(null);
  for (var i = 0; i < rows.length; i++) {
    var k = rows[i][key];
    map[k] = (map[k] || 0) + 1;
  }
  self.postMessage(map);
};`;
var worker = new Worker(URL.createObjectURL(new Blob([workerCode], { type: 'text/javascript' })));
worker.onmessage = function (e) { renderBars(e.data); };
worker.postMessage({ rows: rows, key: 'cat' });
```

**IndexedDB 最小封装（大容量快照）**

```javascript
function openDB(name, store) {
  return new Promise(function (resolve, reject) {
    var req = indexedDB.open(name, 1);
    req.onupgradeneeded = function () {
      req.result.createObjectStore(store, { keyPath: 'id' });
    };
    req.onsuccess = function () { resolve(req.result); };
    req.onerror = function () { reject(req.error); };
  });
}
async function putAll(db, store, list) {
  var tx = db.transaction(store, 'readwrite');
  list.forEach(function (item) { tx.objectStore(store).put(item); });
  return new Promise(function (r) { tx.oncomplete = r; });
}
```

### 9.4 高性能可视化选型

| 场景 | 首选 | 理由 | 禁忌 |
| ------ | ------ | ------ | ------ |
| 万点以上趋势 | Canvas + 降采样（LTTB） | 绘制成本恒定 | 每点一个 SVG `<circle>` |
| 交互式图表 / 无障碍 | SVG | 可被读屏、可样式化 | 节点数 > 2000 |
| 大屏跑马灯 / 数字滚动 | CSS `transform` + `requestAnimationFrame` | GPU 合成，不重排 | `top/left` 动画 |
| 热力矩阵（时段 × 区域） | CSS Grid + 背景色阶梯 | 零依赖、可打印 | Canvas 文字缩放模糊 |
| 组织/关系图谱 | SVG + 力导向（自写简易版） | 可控、可点击 | 引入重型图库 |

**降采样（LTTB，保留趋势形态）**

```javascript
function lttb(data, threshold) {
  if (threshold >= data.length || threshold < 3) return data;
  var sampled = [data[0]], every = (data.length - 2) / (threshold - 2), a = 0;
  for (var i = 0; i < threshold - 2; i++) {
    var avgX = 0, avgY = 0, start = Math.floor((i + 1) * every) + 1;
    var end = Math.min(Math.floor((i + 2) * every) + 1, data.length);
    for (var j = start; j < end; j++) { avgX += data[j][0]; avgY += data[j][1]; }
    avgX /= (end - start) || 1; avgY /= (end - start) || 1;
    var rangeStart = Math.floor(i * every) + 1;
    var rangeEnd = Math.floor((i + 1) * every) + 1;
    var maxArea = -1, next = rangeStart;
    for (var k = rangeStart; k < rangeEnd; k++) {
      var area = Math.abs((data[a][0] - avgX) * (data[k][1] - data[a][1]) -
                          (data[a][0] - data[k][0]) * (avgY - data[a][1])) * 0.5;
      if (area > maxArea) { maxArea = area; next = k; }
    }
    sampled.push(data[next]); a = next;
  }
  sampled.push(data[data.length - 1]);
  return sampled;
}
```

### 9.5 性能预算（硬指标）

| 指标 | 预算 | 度量方式 |
| ------ | ------ | ---------- |
| 首屏可交互 | ≤ 1.5s（本地 `file://`） | `performance.now()` / Navigation Timing |
| 单文件体积 | ≤ 800KB（超限则外置数据） | 构建前脚本检查 |
| DOM 节点数 | ≤ 3000 | `document.getElementsByTagName('*').length` |
| 滚动帧率 | ≥ 50 FPS | DevTools Performance / `requestAnimationFrame` 采样 |
| 单次主线程任务 | ≤ 50ms | Performance 面板长任务 |
| localStorage 占用 | ≤ 2MB（预留余量） | 遍历键值累加字节 |

```javascript
/* 轻量埋点：首屏、渲染、交互三段计时 */
performance.mark('boot');
window.addEventListener('load', function () {
  performance.mark('ready');
  performance.measure('first-screen', 'boot', 'ready');
  var t = performance.getEntriesByName('first-screen')[0];
  console.log('[YYC³] 首屏 ' + Math.round(t.duration) + 'ms');
});
```

### 9.6 安全与合规基线

| 风险 | 做法 |
| ------ | ------ |
| 密钥泄露 | 前端不落任何长期 Token；用后端签名短票据 |
| 敏感字段 | 姓名/手机号默认脱敏（`138****8888`），导出前二次确认 |
| 存储越权 | `localStorage` 仅存非敏感配置；业务数据进 IndexedDB 并做来源校验 |
| XSS | 一律 `textContent` / `escapeHTML()`，禁止拼接用户输入进 `innerHTML` |
| 外链跳转 | `rel="noopener noreferrer"`，`target="_blank"` |

---

## 十、强量化设计高级功能

> **一句话**：没有「目标值 / 实际值 / 达成率」的卡片，只是装饰；有口径、有对比、有趋势的卡片，才是管理工具。

### 10.1 量化设计四层模型

```
① 指标字典            ② 采集口径              ③ 计算引擎              ④ 可视表达
┌──────────────┐   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ 名称/单位/口径 │ → │ 数据源/频率   │ → │ 聚合/同比/分位 │ → │ 卡片/图表/色阶 │
│ 目标值/责任人  │   │ 清洗规则/校验 │   │ 异常/评分模型  │   │ 状态灯/下钻    │
└──────────────┘   └──────────────┘   └──────────────┘   └──────────────┘
        ▲                                                          │
        └──────────── 口径回写：图表争议 → 回到指标字典校准 ──────────┘
```

### 10.2 指标卡（KPI Card）标准骨架

```
┌──────────────────────────────────────────────┐
│ 指标名称                     [口径 ⓘ]  [状态●] │
│                                              │
│  128.6 万        目标 150 万                  │  ← 主数值（大号等宽数字）
│  ▲ 12.4% 同比     ▼ 3.1% 环比                 │  ← 对比层
│  ████████████░░░░░  85.7%                    │  ← 达成率条
│  责任人：张经理 · 更新于 11-27 09:30           │  ← 溯源层
└──────────────────────────────────────────────┘
```

| 层级 | 内容 | 规范 |
| ------ | ------ | ------ |
| 主数值 | 实际值 + 单位 | 千分位；≥ 万用「万」，保留 1 位小数 |
| 对比层 | 同比 / 环比 / 目标差 | 涨跌用 `--accent-e` / `--accent-r`，但「成本类」涨为红 |
| 达成层 | 达成率条 + 百分比 | ≥100% 绿；80–99% 橙；<80% 红 |
| 溯源层 | 责任人 + 更新时间 + 口径入口 | 任何数字必须可回查 |

### 10.3 量化计算函数库

```javascript
var Q = {
  /* 达成率：目标为 0 时安全兜底 */
  rate: function (actual, target) {
    return target ? actual / target : 0;
  },
  /* 同比 / 环比 */
  yoy: function (cur, last) { return last ? (cur - last) / last : null; },
  mom: function (cur, prev) { return Q.yoy(cur, prev); },
  /* 复合增长率 */
  cagr: function (end, begin, years) {
    return begin > 0 && years > 0 ? Math.pow(end / begin, 1 / years) - 1 : null;
  },
  /* 移动平均（平滑噪声，识别趋势） */
  ma: function (arr, n) {
    return arr.map(function (_, i) {
      if (i < n - 1) return null;
      var s = 0;
      for (var j = 0; j < n; j++) s += arr[i - j];
      return s / n;
    });
  },
  /* 分位数（P50 / P90，比均值抗极值） */
  pct: function (arr, p) {
    if (!arr.length) return null;
    var a = arr.slice().sort(function (x, y) { return x - y; });
    var idx = (a.length - 1) * p;
    var lo = Math.floor(idx), hi = Math.ceil(idx);
    return lo === hi ? a[lo] : a[lo] + (a[hi] - a[lo]) * (idx - lo);
  },
  /* Z-Score 异常检测：|z| ≥ 2.5 记为异常 */
  zscore: function (arr) {
    var n = arr.length;
    if (n < 3) return arr.map(function () { return 0; });
    var mean = arr.reduce(function (s, v) { return s + v; }, 0) / n;
    var sd = Math.sqrt(arr.reduce(function (s, v) { return s + (v - mean) * (v - mean); }, 0) / n);
    return arr.map(function (v) { return sd ? (v - mean) / sd : 0; });
  },
  /* RFM 评分：R/F/M 各 1–5 分，加权后分层 */
  rfm: function (r, f, m) {
    var score = r * 0.4 + f * 0.3 + m * 0.3;
    return score >= 4.2 ? '重要价值' : score >= 3.4 ? '重要发展'
         : score >= 2.6 ? '一般维系' : '流失预警';
  },
  /* 漏斗转化：逐级留存 + 总转化 */
  funnel: function (steps) {
    return steps.map(function (v, i) {
      return { value: v, step: i ? v / steps[i - 1] : 1, total: v / steps[0] };
    });
  },
  /* 加权综合评分（0–100，权重和自动归一） */
  score: function (items) {
    var w = items.reduce(function (s, i) { return s + i.weight; }, 0);
    return w ? items.reduce(function (s, i) { return s + i.value * i.weight; }, 0) / w : 0;
  },
  /* 帕累托：累计占比，定位「关键少数」 */
  pareto: function (arr) {
    var total = arr.reduce(function (s, v) { return s + v; }, 0), acc = 0;
    return arr.slice().sort(function (a, b) { return b - a; }).map(function (v) {
      acc += v;
      return { value: v, share: total ? v / total : 0, cum: total ? acc / total : 0 };
    });
  }
};
```

**五环闭环量化示例（可直接映射到看板）**

```javascript
var rings = [
  { key: 'lead',     name: '引流', actual: 120, target: 150, weight: 0.20 },
  { key: 'return',   name: '回流', actual: 210, target: 300, weight: 0.20 },
  { key: 'lock',     name: '锁客', actual: 48,  target: 40,  weight: 0.25 },
  { key: 'expand',   name: '拓客', actual: 96,  target: 120, weight: 0.20 },
  { key: 'fission',  name: '裂变', actual: 1.7, target: 1.5, weight: 0.15 }
];
var overall = rings.reduce(function (s, r) {
  return s + Math.min(Q.rate(r.actual, r.target), 1.2) * r.weight;
}, 0);
```

### 10.4 图表选型矩阵

| 分析意图 | 图表 | 必备要素 | 典型指标 |
| ------ | ------ | ---------- | ---------- |
| 看趋势 | 折线 / 面积 | 时间轴、基线、标注峰值 | 营收、客流、完成率 |
| 看构成 | 堆叠柱 / 环形 | 总量、占比、图例排序 | 收入结构、渠道占比 |
| 看对比 | 条形（横向） | 排序、目标刻度 | 门店/区域排名 |
| 看分布 | 直方图 / 箱线 | 分箱说明、P50/P90 | 客单价、停留时长 |
| 看相关 | 散点 / 气泡 | 相关系数、趋势线 | 投入 vs 产出 |
| 看达成 | 子弹图 / 进度条 | 目标线、色阶 | 五环达成率 |
| 看路径 | 漏斗 / 桑基 | 逐级转化、流失标注 | 引流→裂变链路 |
| 看优先级 | 四象限矩阵 | 轴定义、气泡大小 | 影响度 × 紧急度 |

### 10.5 数据质量校验

| 维度 | 规则 | 失败处理 |
| ------ | ------ | ---------- |
| 完整性 | 必填字段非空 | 标红 + 汇总缺失率 |
| 唯一性 | 主键无重复 | 自动去重并记录条数 |
| 值域 | 数值在合理区间 | 钳制 + 异常清单 |
| 连续性 | 时间序列无断点 | 补 `null` 并在图上演进标注 |
| 一致性 | 跨表同口径对齐 | 阻断展示，提示口径冲突 |

```javascript
/* 数据质量分：0–100，四维加权 */
function qualityScore(rows, rules) {
  var total = rows.length || 1;
  var miss = rows.filter(function (r) {
    return rules.required.some(function (k) { return r[k] === undefined || r[k] === ''; });
  }).length;
  var bad = rows.filter(function (r) {
    return rules.ranges.some(function (rg) {
      var v = r[rg.key];
      return typeof v === 'number' && (v < rg.min || v > rg.max);
    });
  }).length;
  var idSet = {}, dup = 0;
  rows.forEach(function (r) {
    if (idSet[r[rules.pk]]) dup++; else idSet[r[rules.pk]] = 1;
  });
  return Math.max(0, Math.round(100 - (miss / total) * 45 - (bad / total) * 35 - (dup / total) * 20));
}
```

### 10.6 数字可读性规范

| 场景 | 规范 | 示例 |
| ------ | ------ | ------ |
| 大数 | 万 / 亿单位，保留 1 位小数 | `128.6 万` 而非 `1286000` |
| 比率 | 百分比保留 1 位，涨跌带符号 | `+12.4%` / `-3.1%` |
| 金额 | 千分位 + 币种符号 | `¥1,286,000` |
| 缺口 | 用「差 / 需」表达可行动信息 | `距目标还差 21.4 万` |
| 空态 | 不给 0，给原因与下一步 | `暂无数据 · 请先导入 11 月流水` |
| 更新时间 | 精确到分钟 + 时区 | `11-27 09:30 (UTC+8)` |

---

## 十一、技术演进路线图

```
v1.0 视觉基线        v2.0 数据驱动        v3.0 枢纽互联        v4.0 离线协作        v5.0 智能体
┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
│ 单文件    │  →   │ JSON 数据 │  →   │ 多页导航  │  →   │ PWA +    │  →   │ AI 问答   │
│ 暗色主题  │      │ 指标量化  │      │ 深链路由  │      │ 增量同步  │      │ 自动洞察  │
└──────────┘      └──────────┘      └──────────┘      └──────────┘      └──────────┘
   已完成             已完成             本次落地           规划中             规划中
```

| 阶段 | 核心能力 | 关键技术 | 验收标准 |
| ------ | ---------- | ---------- | ---------- |
| **v1.0 视觉基线** | 统一令牌、卡片、折叠、主题 | CSS 变量、`localStorage`、`backdrop-filter` | 新页面 1 小时内可套用模板 |
| **v2.0 数据驱动** | 数据与视图分离、量化指标 | 内嵌 JSON、`fetch`、量化函数库 | 改数据不改结构；指标有目标/实际/达成 |
| **v3.0 枢纽互联** | 页面注册、跳转衔接、深链 | `PAGES[]` 注册表、`#/page/{id}`、导入导出 | 任一页面 ≤ 2 次点击可达 |
| **v4.0 离线协作** | PWA、离线缓存、多端同步 | Service Worker、IndexedDB、CRDT/增量 | 断网可用；两端差异可合并 |
| **v5.0 智能体** | 对话式查询、异常自动归因 | LLM API、向量检索、规则引擎 | 自然语言问数返回图表 + 口径 |

**演进纪律**

1. 每一代只增加「一层」，不推倒重来；旧页面必须能在新枢纽中继续打开。
2. 数据契约先行：先定指标字典与字段口径，再写可视化。
3. 任何新增能力必须附带「降级方案」：无网络、无 API、无权限时仍可读。
4. 页面数量增长时，优先做「注册与检索」（枢纽），而不是复制导航代码。

---

## 十二、多页面衔接枢纽（HUB）规范

> **产物**：`YYC3-HTML-HUB.html` —— 零依赖单文件导航枢纽。
> **能力**：填写「名称 + 地址/路径」即可新增页面按钮；卡片可编辑、删除、拖拽排序、导入导出、断链检查。

### 12.1 四层导航架构

```
L0  YYC3-HTML-HUB.html（总枢纽 · 本文件）
│
├─ L1  域（分类）        技术规范 / NVIDIA 智库 / 知识库 / 经管运维 / AI FAmily / 洛阳地矿
│   │
│   ├─ L2  页面          YYC3-KNOWLEDGE-BASE.html、DGX-SPARK-HUB.html …
│   │   │
│   │   └─ L3  深链      页面内 #/doc/{id}、#/sec/{id}、?tab=xxx
│   │
│   └─ L2  外部链接      https://…（新标签打开，rel="noopener"）
│
└─ 回跳：每个 L2 页面提供「返回枢纽」入口 → ../YYC3-HTML-HUB.html
```

**跳转原则**：枢纽只做「登记与分发」，不复制子页面的内部导航；子页面只保留「返回枢纽」与「返回所属域」两个固定入口，兄弟页面联动走数据契约而非硬编码链接。

### 12.2 页面注册数据结构（PAGES）

```javascript
var PAGES = [
  {
    id: 'p-kb-base',                 // 唯一键（自定义页自动生成 p-{timestamp}）
    title: 'YYC³ 知识库',            // 必填：显示名称
    path: 'YYC3-KNOWLEDGE-BASE.html',// 必填：相对本页路径或 http(s) 地址
    cat: 'knowledge',                // 分类 key
    icon: '📚',                      // emoji 图标
    desc: '项目知识资产总入口',        // 可选：一句话说明
    tags: ['知识库', '检索'],         // 可选：检索标签
    target: 'blank',                 // blank | self
    order: 10,                       // 排序权重
    custom: false,                   // true = 用户新增
    updatedAt: '2026-11-27T09:30:00+08:00'
  }
];
```

### 12.3 新增页面的最小交互

```
┌─ 添加页面 ────────────────────────────────┐
│ 页面名称 *  [__________________________]  │
│ 地址/路径 * [__________________________]  │
│            支持相对路径、http(s)://、#锚点 │
│ 分类        [选择已有 ▾ | 新建分类______] │
│ 图标        [😀]  描述 [________________] │
│ 标签        [逗号分隔____________________] │
│ 打开方式    (•) 新标签  ( ) 当前页        │
│                                           │
│              [取消]        [保存并打开]    │
└───────────────────────────────────────────┘
```

**校验规则**

| 规则 | 说明 | 失败提示 |
| ------ | ------ | ---------- |
| 必填 | 名称、路径不可为空 | 输入框标红 + 聚焦 |
| 协议白名单 | 允许相对路径、`http(s)://`、`#`、`mailto:` | 拒绝 `javascript:` |
| 去重 | 同路径已登记时提示 | 「该路径已存在，是否编辑？」 |
| 自引用 | 不允许指向枢纽自身 | 「无需登记本页」 |
| 路径规范化 | 去除首尾空格、反斜杠转 `/` | 自动修正 |

### 12.4 存储与迁移契约

| 键 | 内容 | 说明 |
| ------ | ------ | ------ |
| `yyc3:hub:pages:v1` | 自定义页面数组 JSON | 与内置种子数据合并渲染 |
| `yyc3:hub:order:v1` | 页面 id 顺序数组 | 拖拽排序结果 |
| `yyc3:hub:cats:v1` | 自定义分类数组 | `{key,name,color,icon}` |
| `yyc3:theme` | `light` / `dark` | 与全系页面共用，跨页保持 |

> 与 §六「统一规范」一致：主题键沿用 `yyc3:theme`；业务键统一 `yyc3:{domain}:{key}:v1`。

### 12.5 深链协议

| 深链 | 行为 | 示例 |
| ------ | ------ | ------ |
| `#/page/{id}` | 高亮并滚动到该页面卡片 | `YYC3-HTML-HUB.html#/page/p-kb-base` |
| `#/cat/{key}` | 切换分类筛选 | `#/cat/ops` |
| `#/search/{kw}` | 带入搜索词 | `#/search/看板` |
| `#/add` | 直接打开「添加页面」弹窗 | `#/add` |
| `#/preview/{id}` | 内嵌预览（iframe） | `#/preview/p-kb-base` |

**实现要点**：`hashchange` 监听 + `history.replaceState` 防回退噪音；未知 hash 静默回落首页，不报错。

### 12.6 断链治理

| 步骤 | 动作 | 说明 |
| ------ | ------ | ------ |
| 1 | 登记时静态校验 | 协议白名单 + 扩展名检查（`.html` / `.htm` / 无扩展名） |
| 2 | 「检查链接」批量探测 | `fetch(path, { method: 'HEAD' })`，超时 3s |
| 3 | 状态标注 | 🟢 可达 / 🔴 不可达 / ⚪ 未检测 / 🟡 本地环境不可探测 |
| 4 | 修复 | 点击卡片「编辑」更新路径；或删除失效项 |
| 5 | 导出留痕 | 导出 JSON 纳入版本管理，作为页面清单基线 |

> **注意**：`file://` 协议下浏览器禁止 `fetch` 本地文件，断链检查会返回「本地环境不可探测」，请用 `python3 -m http.server` 启动本地服务后检测。

### 12.7 子页面接入约定

每个纳入枢纽的页面，建议在 `<head>` 与本页顶部各加一处标记，便于枢纽识别与用户回跳：

```html
<!-- ① head 元信息：声明所属域与枢纽位置 -->
<meta name="yyc3:hub" content="../YYC3-HTML-HUB.html">
<meta name="yyc3:domain" content="knowledge">

<!-- ② 顶栏固定入口：返回枢纽 -->
<a class="hub-back" href="../YYC3-HTML-HUB.html" title="返回 YYC³ HTML 枢纽">← 枢纽</a>

<!-- ③ 可选：接收枢纽带来的高亮参数 -->
<script>
  var from = new URLSearchParams(location.search).get('from');
  if (from === 'hub') document.body.classList.add('from-hub');
</script>
```

### 12.8 枢纽验收清单

- [ ] 填写「名称 + 路径」即可新增，保存后立即出现在网格
- [ ] 新增项刷新后仍在（`localStorage` 持久化）
- [ ] 卡片支持编辑、删除（删除需二次确认）
- [ ] 支持拖拽排序且顺序持久化
- [ ] 支持 JSON 导入/导出，导入前校验结构
- [ ] 搜索支持全角/半角与中文逐字匹配
- [ ] 分类筛选与深链 `#/cat/{key}` 一致
- [ ] 断链检查在 http 环境可用，file 环境给出明确提示
- [ ] 375px 宽度无横向滚动；主题切换跨页保持
- [ ] 外部链接一律 `target="_blank" rel="noopener noreferrer"`

---

## 十三、新页面开发 Checklist

创建新的 YYC³ HTML 页面时，按以下 Checklist 执行：

### 13.1 必须（MUST）

- [ ] 复制完整 `:root` CSS 变量定义
- [ ] 复制 `.light` 浅色主题覆写
- [ ] 实现 `toggleTheme()` + `initTheme()` 主题切换
- [ ] 使用 `--accent-v/c/e/r` 色彩体系，禁止硬编码颜色
- [ ] 使用 `var(--font)` 字体栈
- [ ] `<meta viewport>` 移动端适配
- [ ] `@media (max-width: 768px)` 移动端断点
- [ ] SVG data URI favicon（渐变背景 + 字母）
- [ ] 所有交互元素有 hover 反馈
- [ ] 所有动画使用 CSS `transition`/`animation`（非 JS 驱动）
- [ ] 主题键统一 `yyc3:theme`，业务键统一 `yyc3:{domain}:{key}:v1`
- [ ] 图标按钮补 `aria-label`；不写 `user-scalable=no`
- [ ] 声明 `@media (prefers-reduced-motion: reduce)` 降级动效
- [ ] 所有数字指标具备「目标值 / 实际值 / 达成率」三要素（若为数据页）
- [ ] 首屏可交互 ≤ 1.5s、DOM 节点 ≤ 3000（见 §9.5）
- [ ] 功能控件使用统一 SVG 图标注册表，emoji 仅用于内容表达（见 §十五）
- [ ] 图标按钮具备 `aria-label`，移动端热区 ≥ 44×44
- [ ] 正文对比度 ≥ 4.5:1，图标与背景 ≥ 3:1

### 13.2 推荐（SHOULD）

- [ ] 侧边栏导航（280px fixed + 搜索 + 分组）
- [ ] 顶栏 sticky + 毛玻璃 (`backdrop-filter: blur`)
- [ ] Hero 区域（渐变背景 + 统计数字）
- [ ] 卡片网格 (`grid-template-columns: repeat(auto-fill, minmax(320px, 1fr))`)
- [ ] 数据驱动渲染（JS 数据数组 → DOM 生成）
- [ ] `localStorage` 状态持久化
- [ ] `::selection` 选区颜色自定义
- [ ] 自定义滚动条样式（`::-webkit-scrollbar`）
- [ ] 在 `YYC3-HTML-HUB.html` 登记入口，并在本页保留「返回枢纽」
- [ ] 引入 `/ YYC³` 统一的空态、错误态与更新时间标注

### 13.3 可选（MAY）

- [ ] Hash 路由（`#section-id`；枢纽支持 `#/page/{id}`）
- [ ] 进度追踪系统
- [ ] 导入/导出功能（JSON / CSV）
- [ ] 实时时钟组件
- [ ] 分享功能（`navigator.share`）
- [ ] 卡片入场动画（`fadeUp`）
- [ ] 脉冲动画装饰
- [ ] 大数据量列表使用虚拟滚动 / Web Worker
- [ ] 图表支持降采样与 P50/P90 分位标注

---

## 十四、文件命名与组织

```
YYC3-HTML-文件汇集/
├── YYC3-HTML-HUB.html              ← 多页面衔接枢纽（可自定义添加页面/按钮）
├── YYC3-HTML-设计指导文档.md         ← 本文档
├── HTML-技术核心项分析指导.html       ← 技术核心与大数据的分析样本
├── YYC3-KNOWLEDGE-BASE.html        ← L2 页面示例（知识库域）
├── YYC3-NVIDIA-DGX-智库/
│   ├── DGX-SPARK-HUB.html          ← 在线版（加载外部数据）
│   └── DGX-SPARK-HUB-OFFLINE.html  ← 离线版（内嵌全量数据）
└── YYC3-经管运维-标规文档/
    └── Mymgmt-经管运维-全景中心.html  ← L2 页面示例（经管运维域）
```

**命名规范**：

- 总枢纽：`YYC3-HTML-HUB.html`（唯一 L0 入口，路径登记集中在 `PAGES[]`）
- 主应用：`{产品名}-HUB.html`
- 离线版：`{产品名}-HUB-OFFLINE.html`
- 数据源：`{产品名}-DATA.js`
- 设计文档：`YYC3-{主题}.html` / `YYC3-{主题}.md`
- 页面标题：`主题 · 域 | YYC³`

---

## 十五、统一图标与主题扩展规范

> **来源判定**：《YYC³ 自定义主题设计》v2.1 中约 60% 的内容可借鉴，30% 需改造，10% 不适用。
> **本章目标**：把「功能组件」的图标语言收敛成一套可注册、可校验、可跨页复用的模块。

### 15.1 借鉴判定表

| 来源内容 | 判定 | 本规范落地方式 |
| ------ | ------ | ---------- |
| 语义化颜色变量（OKLch） | ✅ 借鉴 | 设计期用 OKLch 调色，交付统一 HEX；语义仍走 `--accent-*` |
| 字号 / 字重阶（xs–5xl） | ✅ 借鉴 | 裁剪为 `--fs-xs`–`--fs-3xl` + `--fw-*`（见 §2.4） |
| 间距 / 圆角 / 阴影阶 | ✅ 借鉴 | 4px 基准；圆角 6 级；阴影 5 级（见 §2.4） |
| 品牌元素（Logo / 标语 / 标题 / 版权） | ✅ 借鉴 | 统一 `BRANDING` 对象（见 §15.8） |
| 主题 JSON 导入导出 + 版本 | ✅ 借鉴 | `yyc3:theme:custom:v1`；IndexedDB 存快照，最多 50 版 |
| WCAG AA/AAA 对比度检测 | ✅ 借鉴 | 内置 `contrast()`（见 §15.9）+ 发布前校验 |
| 实时预览 / 分屏对比 / 断点预览 | 🔧 改造 | 单文件内改 CSS 变量即时生效；375 / 768 / 1440 三档自检 |
| 字体上传（IndexedDB） | 🔧 改造 | 仅作可选能力；默认只用系统字体栈，保证离线与体积 |
| React 组件 / Zustand 状态库 | ❌ 不采用 | 违背零依赖单文件原则，改为原生 JS + CSS 变量 |
| Logo / 背景视频上传 | 🔧 改造 | 单文件优先 SVG data URI，避免外链与体积膨胀 |

**结论**：值得借鉴的是「**令牌分层 + 语义命名 + 可导入导出 + 可访问性校验**」这套方法，而不是它的工程栈。

### 15.2 图标体系三层

```
┌─────────────────────────────────────────────────────────────┐
│ ① 功能图标（Functional）  线性 SVG · 24 网格 · currentColor    │
│    用于：按钮、导航、工具栏、表格操作、状态提示                    │
├─────────────────────────────────────────────────────────────┤
│ ② 状态标识（Status）      圆点 / 徽标 / 进度                   │
│    用于：可达性、完成度、风险等级（必须配文字或 title）             │
├─────────────────────────────────────────────────────────────┤
│ ③ 内容图标（Content）     emoji / 插画                        │
│    用于：卡片主题、分类、空态插画（不承载操作语义）                 │
└─────────────────────────────────────────────────────────────┘
```

| 层 | 允许的形态 | 禁止 | 理由 |
| ------ | ---------- | ------ | ------ |
| 功能图标 | 内联 SVG symbol | emoji、位图、字体图标 | 需可着色、可缩放、跨平台一致 |
| 状态标识 | 8px 圆点 + 文案 | 仅用颜色区分 | 色盲可用性 |
| 内容图标 | emoji（固定字号） | 用 emoji 表示删除/导出等操作 | 字形随系统变化，语义不稳定 |

### 15.3 图形规格

| 参数 | 值 | 说明 |
| ------ | ------ | ------ |
| 视图框 | `0 0 24 24` | 统一网格，便于对齐 |
| 描边 | `1.75` | 小尺寸下仍清晰；不随缩放改描边 |
| 端点 / 连接 | `round` / `round` | 柔和、与圆角体系一致 |
| 填充 | `none` | 线性风格，避免实心块过重 |
| 颜色 | `currentColor` | 由父级 `color` 控制；SVG 内禁止硬编码 |
| 尺寸阶 | 14 / 16 / 18 / 24 / 32 | 对应 `--icon-xs/sm/md/lg/xl` |
| 对齐 | `vertical-align: -0.15em` | 与文字基线协调 |
| 间距 | 图标与文字 `6px` | `gap: 6px`，不用 margin 拼接 |

### 15.4 功能图标注册表

> 命名用「语义」而非「形状」：`download` 而不是 `arrow-down`；新增图标只追加，不改名。

```javascript
var ICONS = {
  search:   '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/>',
  plus:     '<path d="M12 5v14M5 12h14"/>',
  edit:     '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash:    '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
  eye:      '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  upload:   '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
  refresh:  '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
  link:     '<path d="M9 15l6-6"/><path d="M10.5 6.5 12 5a4 4 0 0 1 6 6l-1.5 1.5"/><path d="M13.5 17.5 12 19a4 4 0 0 1-6-6l1.5-1.5"/>',
  menu:     '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:    '<path d="M6 6l12 12M18 6 6 18"/>',
  moon:     '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
  sun:      '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  chevron:  '<path d="M9 6l6 6-6 6"/>',
  back:     '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  check:    '<path d="M4 12l5 5L20 6"/>',
  alert:    '<path d="M12 3 22 21H2Z"/><path d="M12 9v5M12 17h.01"/>',
  info:     '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  copy:     '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  share:    '<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="M16 6l-4-4-4 4M12 2v14"/>',
  filter:   '<path d="M3 4h18l-7 8v6l-4 2v-8L3 4Z"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5"/>'
};

function renderIcon(name, size, label) {
  var body = ICONS[name];
  if (!body) return '';
  var a11y = label
    ? 'role="img" aria-label="' + label + '"'
    : 'aria-hidden="true" focusable="false"';
  return '<svg class="ic" width="' + (size || 18) + '" height="' + (size || 18) +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" ' +
    'stroke-linecap="round" stroke-linejoin="round" ' + a11y + '>' + body + '</svg>';
}
```

**安全**：`renderIcon()` 只接受注册表中的 key，禁止把用户输入拼进 SVG。

### 15.5 功能语义映射（唯一对应）

| 功能 | icon key | 中文文案 | 使用位置 |
| ------ | ------ | ---------- | ---------- |
| 搜索 | `search` | 搜索 | 侧边栏 / 顶栏输入框 |
| 新增 | `plus` | 添加 / 新建 | 顶栏、空态、分组标题 |
| 编辑 | `edit` | 编辑 | 卡片操作、表格行 |
| 删除 | `trash` | 删除 / 移除 | 卡片操作（需二次确认） |
| 预览 | `eye` | 预览 | 卡片操作 |
| 导出 | `download` | 导出 | 顶栏、数据面板 |
| 导入 | `upload` | 导入 | 顶栏、数据面板 |
| 重置 | `refresh` | 重置 / 刷新 | 顶栏、设置面板 |
| 检查链接 | `link` | 检查 | 枢纽顶栏 |
| 菜单 | `menu` | 菜单 | 移动端顶栏 |
| 关闭 | `close` | 关闭 | 弹窗、抽屉 |
| 主题 | `moon` / `sun` | 深色 / 浅色 | 顶栏 |
| 进入 | `chevron` | 打开 / 查看 | 卡片、列表行 |
| 返回 | `back` | 返回 | 详情页、枢纽回跳 |
| 完成 | `check` | 完成 / 已保存 | 步骤、Toast |
| 警告 | `alert` | 警告 | 表单、危险操作 |
| 提示 | `info` | 说明 / 口径 | 指标卡、帮助 |
| 复制 | `copy` | 复制 | 代码块、链接 |
| 分享 | `share` | 分享 | 页面操作 |
| 筛选 | `filter` | 筛选 | 列表工具栏 |
| 外链 | `external` | 新标签打开 | 外链按钮 |

> **一致性约束**：同一功能在任意页面必须使用同一 key 与同一文案；如需改图标，走「注册表版本升级」，不在单页临时替换。

### 15.6 功能组件应用矩阵

| 组件 | 图标尺寸 | 容器 | 规则 |
| ------ | ---------- | ------ | ------ |
| 图标按钮 `.icon-btn` | 18 | 34×34 / 移动 44×44 | 必须有 `aria-label` + `title` |
| 主按钮（带文字） | 16 | 高 34 | 图标左、文字右，间距 6px |
| 输入框前缀 | 16 | — | 使用 `--text3`，聚焦时随边框变亮 |
| 侧边导航 | 18 | 行高 34 | 激活态用 `--accent-v`，不只靠背景色 |
| 卡片头图标 | 22–24 | 40×40，圆角 10 | 背景 `--surface-hover`，内容图标可用 emoji |
| 标签 / 徽章 | 12–14 | 高 20 | 图标不单独承担语义，需带文字 |
| 状态点 | 8（圆） | — | 颜色 + `title` + 文案三重表达 |
| 表格操作列 | 16 | 28×28 | 危险操作靠右，红色仅 hover 出现 |
| 空态 | 32–48 | — | 插画/emoji + 一句原因 + 一个行动按钮 |
| Toast | 16 | — | 成功/警告/错误图标 + 文案，不只用颜色 |

### 15.7 交互与无障碍规则

1. 图标按钮必须提供 `aria-label`；同一区域多个图标按钮的文案不得重复。
2. 纯装饰图标一律 `aria-hidden="true"`，避免读屏重复播报。
3. 键盘焦点必须可见：`:focus-visible { outline: 2px solid var(--accent-v); outline-offset: 2px; }`。
4. 移动端点击热区 ≥ 44×44（可通过伪元素扩大，不放大图形）。
5. 图标与背景对比度 ≥ 3:1（WCAG 1.4.11 非文本对比度）。
6. 禁用态同时降低透明度并设 `cursor: not-allowed`，不能只变灰。
7. 加载态使用旋转动画 + `aria-busy="true"`，并在 `prefers-reduced-motion` 下停止旋转。
8. 禁止仅用图标表达「成功/失败/风险」，必须配文字、`title` 或 `aria-label`。
9. 同一按钮内不混用 emoji 与 SVG；同一页面不混用两套线性风格。
10. 危险操作图标必须与二次确认绑定，且默认不聚焦。

### 15.8 品牌与主题配置（借鉴后改造）

```javascript
var BRANDING = {
  title: 'YYC³',
  slogan: {
    zh: '言启象限 | 语枢未来',
    en: 'Words Initiate Quadrants, Language Serves as Core for Future'
  },
  subSlogan: {
    zh: '万象归元于云枢 | 深栈智启新纪元',
    en: 'All things converge in cloud pivot; Deep stacks ignite a new era of intelligence'
  },
  contact: { email: 'admin@0379.email', website: 'https://yanyucloudcube.com' },
  copyright: { year: 2026, owner: 'YanYuCloudCube™', license: 'MIT' }
};
```

**主题包结构（导入 / 导出同一格式）**

```json
{
  "version": "2.1.0",
  "name": "宇宙之夜 · 定制",
  "type": "dark",
  "tokens": {
    "colors": {
      "accent-v": "#8b5cf6",
      "accent-c": "#06b6d4",
      "bg": "#0a0a0f",
      "bg2": "#12121a",
      "text": "#f1f1f6"
    },
    "font": { "fs-base": "14px", "fw-semibold": "600" },
    "layout": { "radius-md": "12px", "space-4": "16px" },
    "icons": { "stroke": 1.75, "size": 18 }
  },
  "branding": {
    "title": "YYC³",
    "sloganZh": "言启象限 | 语枢未来",
    "logo": "data:image/svg+xml,..."
  },
  "updatedAt": "2026-11-27T10:00:00+08:00"
}
```

```javascript
/* 应用主题：只写变量，不写组件样式 */
function applyTheme(theme) {
  var root = document.documentElement;
  var t = theme.tokens || {};
  ['colors', 'font', 'layout'].forEach(function (group) {
    Object.keys(t[group] || {}).forEach(function (k) {
      root.style.setProperty('--' + k, t[group][k]);
    });
  });
  if (theme.type) root.classList.toggle('light', theme.type === 'light');
  localStorage.setItem('yyc3:theme:custom:v1', JSON.stringify(theme));
}

/* 读取：页面首帧前执行，防止闪烁 */
function initCustomTheme() {
  try {
    var saved = JSON.parse(localStorage.getItem('yyc3:theme:custom:v1'));
    if (saved) applyTheme(saved);
  } catch (e) { /* 静默降级到默认令牌 */ }
}
```

| 能力 | 存储 | 限制 |
| ------ | ------ | ------ |
| 当前自定义主题 | `yyc3:theme:custom:v1` | 单条，覆盖默认令牌 |
| 主题快照 / 版本 | IndexedDB `yyc3-theme / versions` | 最多 50 版，超出按时间淘汰 |
| 主题导入导出 | JSON 文件 | 导入前校验 `version` 与 `tokens` 结构 |
| 对比预览 | 临时 DOM 变量作用域 | 不改全局，关闭即还原 |

> **单文件约束**：主题包必须能随 HTML 一起邮件传输，因此 Logo 使用 SVG data URI，背景优先纯色或渐变，不引用本地绝对路径。

### 15.9 对比度自检

```javascript
function luminance(hex) {
  var c = hex.replace('#', '');
  if (c.length === 3) c = c.split('').map(function (x) { return x + x; }).join('');
  var rgb = [0, 2, 4].map(function (i) { return parseInt(c.substr(i, 2), 16) / 255; });
  var a = rgb.map(function (v) {
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
}
function contrast(a, b) {
  var l1 = luminance(a), l2 = luminance(b);
  return ((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2);
}
/* 验收：正文 ≥ 4.5，大字号 ≥ 3.0，图标/边框 ≥ 3.0 */
```

| 组合 | 最低要求 | 检查对象 |
| ------ | ---------- | ---------- |
| `--text` / `--bg` | ≥ 7.0（AAA） | 正文、标题 |
| `--text2` / `--bg` | ≥ 4.5（AA） | 次要文字 |
| `--text3` / `--bg` | ≥ 3.0 | 辅助文字、占位符（仅非关键信息） |
| 图标 / 卡片背景 | ≥ 3.0 | 功能图标 |
| 按钮文字 / 按钮底色 | ≥ 4.5 | 主按钮、危险按钮 |

### 15.10 图标模块验收清单

- [ ] 所有功能控件使用 SVG 图标，不使用 emoji 承载操作
- [ ] 图标统一 `24×24 / 1.75 / currentColor`，无内联硬编码颜色
- [ ] 同一语义仅一个 icon key，跨页面命名一致
- [ ] 图标按钮具备 `aria-label`、`title`、`:focus-visible`
- [ ] 移动端热区 ≥ 44×44
- [ ] 图标与背景对比度 ≥ 3:1，正文 ≥ 4.5:1
- [ ] 状态表达不依赖单一颜色
- [ ] 危险操作图标与二次确认绑定
- [ ] `prefers-reduced-motion` 下加载动画降级
- [ ] 主题包可导出 / 导入，且首帧无闪烁

---

## 附录：色彩速查表

```
紫 #8b5cf6  ██████████  accent-v  品牌 · 强调 · 激活态
青 #06b6d4  ██████████  accent-c  链接 · 信息 · 提示
绿 #22c55e  ██████████  accent-e  成功 · 完成 · 简单
橙 #f59e0b  ██████████  accent-o  警告 · 中等
红 #ef4444  ██████████  accent-r  错误 · 高难度 · 删除
粉 #ec4899  ██████████  accent-p  创意 · 多媒体
```

## 附录 B：功能图标速查

| 语义 | key | 语义 | key |
| ------ | ------ | ------ | ------ |
| 搜索 | `search` | 新增 | `plus` |
| 编辑 | `edit` | 删除 | `trash` |
| 预览 | `eye` | 导出 | `download` |
| 导入 | `upload` | 重置 | `refresh` |
| 检查 | `link` | 菜单 | `menu` |
| 关闭 | `close` | 深/浅色 | `moon` / `sun` |
| 进入 | `chevron` | 返回 | `back` |
| 完成 | `check` | 警告 | `alert` |
| 说明 | `info` | 复制 | `copy` |
| 分享 | `share` | 筛选 | `filter` |
| 外链 | `external` | | |

> 统一规格：`viewBox="0 0 24 24"` · `stroke-width="1.75"` · `stroke="currentColor"` · `fill="none"` · `stroke-linecap/linejoin="round"`。

---

*YanYuCloudCube™ — 言启千行代码，语枢万物智能*
*本文档为 YYC³ 全系 HTML 应用的统一设计规范（v2.1），新页面开发须严格遵循*
