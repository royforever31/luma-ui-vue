# Luma Design System · Vue 3 组件库与展示应用

基于原始 **「柔光渐层」** 静态设计稿，使用 **Vue 3 + Vite + TypeScript** 构建的组件库与展示应用。原始设计稿完整归档在 [`design/`](./design)，其中包含 4 个静态页面、设计 Token、组件样式、图标与交互脚本，可直接双击 `design/index.html` 查看视觉基准。

## 快速开始

```bash
npm install
npm run dev       # 启动开发服务器
npm run build     # 类型检查 + 生产构建
npm run preview   # 预览生产构建
npm run test      # Vitest 单元测试
npm run typecheck # vue-tsc 类型检查
```

> 依赖安装建议使用可访问的 npm 镜像源：`npm install --registry=https://registry.npmmirror.com`。

## 页面与路由

| 路由 | 说明 |
| --- | --- |
| `/` | 总览：品牌 Hero、设计原则、六色基因、柔光卡片解剖与板块入口 |
| `/foundations` | 设计基础：主色 / 语义色阶、字体、间距与圆角、光影、动效、90 个图标与无障碍 |
| `/components` | 组件库：9 大分类、交互演示、日期时间与上传多形态、KPI 图表同步动效、表格、浮层 |
| `/layouts` | 页面布局：运营控制台、数据列表、项目详情、设置与表单、登录与认证、定价与营销；支持全屏预览 |

顶部栏包含 **外观菜单**（6 套主色 + 浅色 / 深色 / 系统主题）与快速明暗切换；主题状态通过 URL 参数、`localStorage` 与 `data-*` 属性同步。

## 技术栈

- **Vue 3**：Composition API + `<script setup>` + TypeScript
- **Vite 6**：开发服务器与生产构建
- **Vue Router 4**：路由与锚点滚动
- **Vitest + @vue/test-utils + jsdom**：组件单元测试
- **样式体系**：延续原设计稿的 CSS 变量 / BEM 类名与紧凑 32px 体系，不引入第三方 UI 库或 CSS 框架

## 目录结构

```text
├─ design/                      # 原始静态设计稿存档（独立可用）
├─ public/favicon.svg
├─ src/
│  ├─ main.ts / App.vue         # 入口、全局 Toast / 复制 / 链接拦截
│  ├─ router/                   # 路由配置
│  ├─ styles/                   # tokens / base / components / docs / layouts / theme / app
│  ├─ icons/icons.ts            # 90 个图标数据与 SVG Sprite 挂载
│  ├─ composables/
│  │  ├─ theme.ts               # 6 主色 + 明暗 / 系统主题
│  │  ├─ toast.ts               # Toast 队列
│  │  ├─ useCountUp.ts          # 数字计数
│  │  └─ useLayoutEnhancements.ts # 布局页静态区域交互桥接
│  ├─ directives/clickOutside.ts
│  ├─ components/
│  │  ├─ ui/                    # Button / IconButton / Badge / Chip / Avatar / Segmented / Tabs / Breadcrumbs / Steps / Icon
│  │  ├─ form/                  # Input / Textarea / Select / Stepper / Slider / Switch / Checkbox / RadioGroup / DateRange / TimePicker / TimeRange / Upload*
│  │  ├─ overlay/               # Dropdown / Modal / Drawer
│  │  ├─ feedback/              # Alert / Progress / Spinner / ToastHost
│  │  ├─ data/                  # KpiCard / KpiExt / DataTable / Pagination
│  │  └─ layout/                # AppTopbar / AppearanceMenu / UserMenu / PageLoader
│  ├─ utils/                    # formatBytes / count-up helpers
│  └─ views/                    # HomeView / FoundationsView / ComponentsView / LayoutsView
└─ tests/unit/                  # Vitest 组件测试
```

## 核心实现

### 主题系统

- `src/composables/theme.ts` 维护 6 套主色：松石青、赤陶橘、深海蓝、苔原绿、石墨黑、月光紫。
- 根节点 `html` 使用 `data-primary`、`data-theme`、`data-theme-pref` 驱动全部 CSS Token。
- 根目录 `index.html` 内联首屏主题初始化脚本，避免刷新闪烁；支持 URL 参数 `?theme=dark&primary=ocean`。
- 组件库 `AppearanceMenu`、`UserMenu` 均可切换主色与显示模式；用户菜单内主色为一行 6 个圆形色点。

### 设计系统与尺寸

- 控件默认统一 **32px**，中号 / 大号尺寸样式与 Token 已移除。
- 按钮：主要 / 描边 / 幽灵 / 鎏金 / 危险 / 文字链接；主要、鎏金、危险按钮四边统一 1px 实色边框与中性阴影。
- 分段控制与胶囊标签页共用 32px 轨道与滑动指示块；下划线标签页使用滑动下划线。
- 筛选标签 28px；表格默认紧凑。

### 关键交互

- **日期与时间**：日期范围（快捷预设 / 区间高亮 / 月份切换 / 手动选择）、单时间、开始–结束时间与时长校验。
- **上传**：拖拽 Dropzone、行内按钮、头像 / 封面图片预览、带进度上传队列（模拟进度）。
- **KPI 动效**：基础 KPI 进入视口数字计数；扩展指标卡的数字与折线 / 面积 / 圆点、圆环弧线、柱状图共享 820ms 缓动同步动效，组件通过 `defineExpose({ replay })` 暴露重播方法，示例页提供「重播动效」按钮。
- **数据表格**：全选 / 半选、行选择、实时搜索与空态。
- **浮层**：Dropdown、Modal、Drawer 支持 Esc 关闭与点击外部关闭；Toast 位于右上角。
- **布局模板**：6 套完整业务页面，包含用户菜单（侧栏贴底等宽 / 6 色切换 / 主题切换）、标签页、筛选表格、计费切换、全屏预览等。
- **无障碍**：键盘标签页方向键、ARIA 属性、焦点环、`prefers-reduced-motion` 降级。

## 测试

```bash
npm run typecheck   # vue-tsc --noEmit
npm test            # 14 项组件 / 交互单元测试
npm run build       # 生产构建
```

浏览器端回归覆盖：4 个路由 × 6 主色 × 浅色/深色 × 320–1440 宽度无横向溢出、主题切换、日期时间、上传、KPI 图表同步、表格筛选、弹窗抽屉、布局用户菜单、计费切换、全屏预览与无控制台报错。

## 二次开发

- 新增主色：在 `src/styles/tokens.css` 添加 `[data-primary="xxx"]` 色阶，在 `theme.ts` 的 `PRIMARY_SCHEMES` 与 `index.html` 内联脚本 `PRIMARIES` 中登记。
- 新增图标：在 `src/icons/icons.ts` 的 `ICONS` 中添加 `name: '<path .../>'`。
- 复用组件：按目录引入对应 `.vue` 组件，全局样式需引入 `tokens.css → base.css → components.css`。
- 调整紧凑尺寸：修改 `src/styles/tokens.css` 中的 `--ctl-*` 与 `--menu-item-*`。
