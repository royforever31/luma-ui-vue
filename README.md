# Luma Design System · Vue 3 组件库与展示应用

基于原始 **「柔光渐层」** 静态设计稿，使用 **Vue 3 + Vite + TypeScript** 构建的组件库与展示应用。原始设计稿完整归档在 [`design/`](./design)，其中包含 4 个静态页面、设计 Token、组件样式、图标与交互脚本，可直接双击 `design/index.html` 查看视觉基准。

当前版本在原有 9 类组件基础上新增 **高级表单 / 高级组件 / 页面模式** 三大分类（共 12 类、45+ Vue 组件），并提供 **12 套新增业务页面模板**：CRUD 列表、多步表单向导、分析报表、结果与异常页、通知中心、发布日历、素材画廊、个人与团队、登录注册与 OTP、帮助中心、任务看板与移动端布局。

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
| `/foundations` | 设计基础：主色 / 语义色阶、字体、间距与圆角、光影、动效、91 个图标与无障碍 |
| `/components` | 组件库：9 大分类、交互演示、日期时间与上传多形态、KPI 图表同步动效、表格、浮层 |
| `/layouts` | 页面布局：6 套页面统一基于 `luma.app / workspace / dashboard` 工作区外壳（侧边栏 + 页头 + 左下角用户弹窗），包含运营控制台、数据列表、项目详情、设置与表单、账号与安全、账单与套餐；支持搜索 / 分类筛选与全屏预览 |
| `/templates` | 更多页面模板：12 套新增业务模板，支持 3 档视口预览、2 档密度切换、全屏预览与模板搜索 |

顶部栏包含 **外观菜单**（6 套主色 + 浅色 / 深色 / 系统主题）与快速明暗切换；主题状态通过 URL 参数、`localStorage` 与 `data-*` 属性同步。

## 技术栈

- **Vue 3**：Composition API + `<script setup>` + TypeScript
- **Vite 6**：开发服务器与生产构建
- **Vue Router 4**：路由与锚点滚动（含 `/templates?template=xxx` 模板直达）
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
│  ├─ icons/icons.ts            # 91 个图标数据与 SVG Sprite 挂载
│  ├─ composables/
│  │  ├─ theme.ts               # 6 主色 + 明暗 / 系统主题
│  │  ├─ toast.ts               # Toast 队列
│  │  ├─ useCountUp.ts          # 数字计数
│  │  └─ useLayoutEnhancements.ts # 布局页静态区域交互桥接
│  ├─ directives/clickOutside.ts
│  ├─ components/
│  │  ├─ ui/                    # Button / IconButton / SplitButton / Badge / Chip / Avatar / Tag / StatusDot / Kbd / Divider / Card / Empty / Skeleton / Tooltip / Segmented / Tabs / Breadcrumbs / Steps / Menu / Collapse
│  │  ├─ form/                  # Input / Textarea / Select / MultiSelect / AutoComplete / Cascader / NumberInput / SearchInput / DatePicker / DateRange / TimePicker / TimeRange / DateTimePicker / Stepper / Slider / RangeSlider / ColorPicker / Switch / Checkbox / RadioGroup / Form / FormItem / Upload* / UploadGallery
│  │  ├─ overlay/               # Dropdown / Popover / Popconfirm / Modal / Drawer / ImagePreview / CommandPalette / Tour
│  │  ├─ feedback/              # Alert / Progress / ProgressCircle / Spinner / ToastHost / Result
│  │  ├─ data/                  # KpiCard / KpiExt / Statistic / Countdown / Timeline / Descriptions / Tree / Transfer / Carousel / DataTable / Pagination
│  │  ├─ layout/                # AppTopbar / AppearanceMenu / UserMenu / NotificationPanel / WorkspaceShell / PageLoader / BrowserFrame / MobileTabBar
│  │  └─ templates/             # 12 套页面模板（CRUD / Wizard / Analytics / Result / Notifications / Calendar / Gallery / ProfileTeam / Auth / HelpSearch / Kanban / Mobile）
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
- 布局页左下角用户弹窗内置通知中心：未读数量徽标、通知列表、单条已读 / 删除与全部已读；页面右上角不再放置通知铃铛与头像。

### 设计系统与尺寸

- 控件默认统一 **32px**，中号 / 大号尺寸样式与 Token 已移除。
- 按钮：主要 / 描边 / 幽灵 / 鎏金 / 危险 / 文字链接；主要、鎏金、危险按钮四边统一 1px 实色边框与中性阴影。
- 分段控制与胶囊标签页共用 32px 轨道与滑动指示块；下划线标签页使用滑动下划线。
- 筛选标签 28px；表格默认紧凑。

### 关键交互

- **日期与时间**：日期范围（快捷预设 / 区间高亮 / 月份切换 / 手动选择）、单时间、开始–结束时间与时长校验。
- **上传**：统一文件类型徽标与行式列表，覆盖拖拽 Dropzone、行内附件、头像 / 封面图片、带失败重试与清除已完成的上传队列、图片墙上传。
- **KPI 动效**：基础 KPI 进入视口数字计数；扩展指标卡的数字与折线 / 面积 / 圆点、圆环弧线、柱状图共享 820ms 缓动同步动效，组件通过 `defineExpose({ replay })` 暴露重播方法，示例页提供「重播动效」按钮。
- **数据表格**：全选 / 半选、行选择、实时搜索与空态。
- **浮层**：Dropdown、Modal、Drawer 支持 Esc 关闭与点击外部关闭；Toast 位于右上角，持久通知统一收进工作区左下角用户弹窗。
- **布局模板**：6 套完整业务页面共用 `WorkspaceShell` 工作区外壳（统一侧边栏、页头、额度卡与左下角用户弹窗），其余 5 套按基础布局重做为素材库、项目详情、工作区设置、账号与安全与账单套餐页面，并保留标签页、筛选表格、计费切换、全屏预览等交互。
- **无障碍**：键盘标签页方向键、ARIA 属性、焦点环、`prefers-reduced-motion` 降级。

### 新增能力（本轮完善）

- **高级表单**：`LumaForm` + `LumaFormItem` 校验体系（必填 / 长度 / 正则 / 自定义校验）、单日期、日期时间组合、数字输入、全局搜索、自动完成、多选、级联选择、双滑块、颜色选择、穿梭框、图片墙上传（上传中 / 失败重试 / 预览）。
- **高级组件**：Tooltip、Popover、Popconfirm、Notification（左下角用户弹窗内的持久通知中心）、CommandPalette（⌘K 命令面板）、ImagePreview（全功能媒体预览器：图片 / 视频 / 音频 / 文本 / PDF，10%–500% 缩放、滚轮光标缩放、拖动平移、双指捏合、旋转、重置、缩略图、上一张 / 下一张、键盘快捷键、下载）、Carousel、Tour（新手引导高亮）、ProgressCircle、Statistic、Countdown、Timeline、Descriptions、Tree、Transfer、Result、Empty、Skeleton、Menu、Collapse、Tag、StatusDot、Kbd、Divider。示例媒体资源位于 `public/media/`（SVG 图片、MP4、MP3、TXT）。
- **组件形态增强**：Tabs 支持下划线 / 胶囊 / 卡片 / 垂直 / 可关闭 / 可新增；Steps 支持垂直 / 错误 / 可点击；Pagination 支持简洁模式 / 每页条数 / 跳页 / 总数；DataTable 支持排序、列设置、批量操作栏、加载态、展开行、固定表头与分页；Modal 支持 sm / md / lg / fullscreen；Drawer 支持四方向与尺寸；Alert 支持 Banner；Toast 支持操作按钮；Progress 支持条纹动画；Button 支持 pressed 状态。
- **全屏预览修复**：修复了页面入场动画残留 `transform` 导致 `position: fixed` 全屏层相对 `.site` 定位的问题；新增 `BrowserFrame` 组件通过 Teleport 挂载到 body，锁定滚动并恢复焦点与 Esc 退出。
- **优化与统一**：模板库图标底座 / 徽章 / 头像对齐修复；DataTable 批量操作条改为视口底部浮层，不再引起表格下移；Steps 可点击区域仅包含圆点与文字，不包含连接线；向导自定义分段控件改为复用 `LumaSegmented`；数据分析、角色权限矩阵与发票表格统一使用 `LumaDataTable` / 标准 `.table` 样式；表单标签与控件间距统一为 8px；媒体预览升级为全功能查看器。

## 测试

```bash
npm run typecheck   # vue-tsc --noEmit
npm test            # 单元测试（组件 / 交互 / 上传 / 工作区外壳与通知中心）
npm run build       # 生产构建
```

浏览器端回归覆盖：5 个路由 × 6 主色 × 浅色/深色 × 320–1440 宽度无横向溢出、主题切换、日期时间、上传多形态、KPI 图表同步、表格筛选 / 排序 / 批量 / 列设置、弹窗抽屉尺寸方向、命令面板、全功能媒体预览（图片 / 视频 / 音频 / 文本、10%–500% 缩放、滚轮、拖动、旋转、键盘、缩略图）、通知中心、向导校验、画廊预览、看板推进、布局搜索筛选、6 套布局与模板库全屏预览（视口固定 + 独立滚动 + 焦点恢复）及无控制台报错。

## 二次开发

- 新增主色：在 `src/styles/tokens.css` 添加 `[data-primary="xxx"]` 色阶，在 `theme.ts` 的 `PRIMARY_SCHEMES` 与 `index.html` 内联脚本 `PRIMARIES` 中登记。
- 新增图标：在 `src/icons/icons.ts` 的 `ICONS` 中添加 `name: '<path .../>'`。
- 复用组件：按目录引入对应 `.vue` 组件，全局样式需引入 `tokens.css → base.css → components.css`。
- 调整紧凑尺寸：修改 `src/styles/tokens.css` 中的 `--ctl-*` 与 `--menu-item-*`。
