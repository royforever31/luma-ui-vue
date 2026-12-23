<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import WorkspaceShell from "@/components/layout/WorkspaceShell.vue";
import BrowserFrame from "@/components/layout/BrowserFrame.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import LumaDateRange from "@/components/form/LumaDateRange.vue";
import LumaEmpty from "@/components/ui/LumaEmpty.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaCard from "@/components/ui/LumaCard.vue";
import LumaAvatar from "@/components/ui/LumaAvatar.vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaDataTable, { type DataColumn, type DataRow } from "@/components/data/LumaDataTable.vue";
import LumaProgress from "@/components/feedback/LumaProgress.vue";
import LumaTag from "@/components/ui/LumaTag.vue";
import LumaTabs from "@/components/ui/LumaTabs.vue";
import LumaSteps from "@/components/ui/LumaSteps.vue";
import LumaCollapse from "@/components/ui/LumaCollapse.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaCheckbox from "@/components/form/LumaCheckbox.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaPriceCard from "@/components/ui/LumaPriceCard.vue";
import LumaTableFilterBar from "@/components/ui/LumaTableFilterBar.vue";
import LumaList from "@/components/ui/LumaList.vue";
import LumaListItem from "@/components/ui/LumaListItem.vue";
import LumaCalendar from "@/components/ui/LumaCalendar.vue";
import LumaOtpInput from "@/components/form/LumaOtpInput.vue";
import LumaKanbanBoard from "@/components/ui/LumaKanbanBoard.vue";

import { clickOutside } from "@/directives/clickOutside";
import { showToast } from "@/composables/toast";
import { useLayoutEnhancements } from "@/composables/useLayoutEnhancements";

const root = ref<HTMLElement | null>(null);
const router = useRouter();
useLayoutEnhancements(root);

const detailTab = ref("overview");
const detailTabOptions = [
  { value: "overview", label: "概览", icon: "pie" },
  { value: "assets", label: "素材", count: 12 },
  { value: "data", label: "数据表现" },
  { value: "discuss", label: "讨论", count: 3 }
];
const detailSteps = [
  { title: "策略确认", desc: "05.06 完成", state: "done" as const },
  { title: "素材制作", desc: "05.12 完成", state: "done" as const },
  { title: "投放测试", desc: "进行中 · 2 天", state: "active" as const },
  { title: "放量复盘", desc: "06.15 开始", state: "todo" as const }
];
const detailTasks = ref([
  { label: "确认三阶段预算分配", meta: "05.08", done: true },
  { label: "完成 12 个素材的脚本与审核", meta: "05.12", done: true },
  { label: "根据测试数据调整出价策略", meta: "05.26 截止", done: false },
  { label: "准备放量复盘模板", meta: "06.10 截止", done: false }
]);
const publishColumns: DataColumn[] = [
  { key: "name", label: "素材" },
  { key: "channel", label: "渠道" },
  { key: "owner", label: "负责人" },
  { key: "time", label: "发布时间" },
  { key: "status", label: "状态" }
];
const publishRows: DataRow[] = [
  { id: "s1", name: "夏日气泡水 · 15s 种草", sub: "S-0241 · 视频", tone: "brand", channel: "抖音", owner: "周予", avatar: "周", ownerTone: "blue", time: "09:30", status: "已发布", statusTone: "green" },
  { id: "s2", name: "通勤包里有什么 · 开箱", sub: "S-0238 · 图文", tone: "blue", channel: "小红书", owner: "林夏", avatar: "林", ownerTone: "brand", time: "12:00", status: "已发布", statusTone: "green" },
  { id: "s3", name: "早八人的早餐 · 场景", sub: "S-0235 · 视频", tone: "gold", channel: "视频号", owner: "苏禾", avatar: "苏", ownerTone: "pink", time: "18:00", status: "待发布", statusTone: "gold" },
  { id: "s4", name: "周末露营清单 · 合集", sub: "S-0229 · 图文", tone: "pink", channel: "小红书", owner: "周予", avatar: "周", ownerTone: "blue", time: "20:00", status: "已排期", statusTone: "blue" }
];
const billingCycle = ref("monthly");
const billingOptions = [{ value: "monthly", label: "月付" }, { value: "yearly", label: "年付" }];
const billingNote = computed(() => billingCycle.value === "monthly" ? "按月灵活付费，随时取消" : "年付立省 20%");
const plans = [
  { name: "基础版", description: "适合个人创作者与刚开始尝试投放的小团队。", tone: "neutral", monthly: "¥0", yearly: "¥0", period: "/ 月", features: ["最多 3 个投放计划", "10 个有效素材额度", "基础 KPI 看板", "7 天数据留存"], actionLabel: "免费开始", actionVariant: "outline" as const, free: true, highlight: false },
  { name: "团队版", description: "适合需要协同与完整数据看板的增长团队。", tone: "brand", monthly: "¥199", yearly: "¥159", period: "/ 月 · 每位成员", features: ["无限投放计划与素材", "完整柔光 KPI 与趋势看板", "团队协作与权限管理", "自动周报与异常提醒", "365 天数据留存"], actionLabel: "开始 14 天试用", actionVariant: "primary" as const, free: false, highlight: true, badge: "最受欢迎" },
  { name: "企业版", description: "适合多品牌、多区域与有合规要求的组织。", tone: "gold", monthly: "定制", yearly: "定制", period: "/ 按需报价", features: ["团队版全部功能", "SSO 与审计日志", "专属客户成功经理", "私有化部署与 SLA"], actionLabel: "联系方案顾问", actionVariant: "gold" as const, free: false, highlight: false }
];
const faqKeys = ref(["faq-1"]);
const faqItems = [
  { key: "faq-1", title: "可以随时切换或取消套餐吗？", content: "可以。升级立即生效，降级或取消将在当前计费周期结束时生效，期间不影响已发布内容与历史数据。" },
  { key: "faq-2", title: "年付方案如何计算优惠？", content: "年付按 10 个月的费用收取 12 个月服务，相当于立省 20%。切换为年付后，页面上方价格会立即更新为折后月均价格。" },
  { key: "faq-3", title: "是否提供发票与对公转账？", content: "团队版与企业版均支持增值税专用发票与对公转账；企业版可签署正式服务合同并约定付款周期。" }
];


const assetSearch = ref("");
const assetStatus = ref("all");
const assetPlatform = ref("all");
const assetDateRange = ref({ start: "2025-05-01", end: "2025-05-31" });
const appliedAsset = reactive({ status: "all", platform: "all", dateRange: { start: "2025-05-01", end: "2025-05-31" } });
const assetStatusOptions = [
  { value: "all", label: "全部状态" },
  { value: "published", label: "已发布" },
  { value: "review", label: "审核中" },
  { value: "draft", label: "草稿" },
  { value: "attention", label: "需关注" }
];
const assetPlatformOptions = [
  { value: "all", label: "全部平台" },
  { value: "抖音", label: "抖音" },
  { value: "小红书", label: "小红书" },
  { value: "视频号", label: "视频号" }
];
const assetColumns: DataColumn[] = [
  { key: "name", label: "素材" },
  { key: "channel", label: "渠道", width: "96px" },
  { key: "status", label: "状态", width: "108px" },
  { key: "cost", label: "消耗", align: "right", width: "108px" },
  { key: "roi", label: "ROI", align: "right", width: "76px" },
  { key: "amount", label: "成交金额", align: "right", width: "112px" },
  { key: "action", label: "操作", align: "right", width: "64px" }
];
const assetRows: DataRow[] = [
  { id: "a1", name: "夏日气泡水 · 15s 种草", code: "S-0241", type: "视频", channel: "抖音", status: "published", statusLabel: "已发布", statusTone: "green", date: "2025-05-24", dateLabel: "05-24 发布", cost: "¥420.00", roi: "5.12", amount: "¥2,150.40", thumbTone: "brand", hidden: "夏日气泡水 15s 种草 S-0241 视频 抖音 已发布 05-24" },
  { id: "a2", name: "通勤包里有什么 · 开箱", code: "S-0238", type: "图文", channel: "小红书", status: "published", statusLabel: "已发布", statusTone: "green", date: "2025-05-23", dateLabel: "05-23 发布", cost: "¥286.50", roi: "4.38", amount: "¥1,254.87", thumbTone: "blue", hidden: "通勤包里有什么 开箱 S-0238 图文 小红书 已发布 05-23" },
  { id: "a3", name: "早八人的早餐 · 场景", code: "S-0235", type: "视频", channel: "视频号", status: "review", statusLabel: "审核中", statusTone: "gold", date: "2025-05-21", dateLabel: "待审核", cost: "¥150.00", roi: "3.26", amount: "¥489.00", thumbTone: "gold", hidden: "早八人的早餐 场景 S-0235 视频 视频号 审核中" },
  { id: "a4", name: "周末露营清单 · 合集", code: "S-0229", type: "图文", channel: "小红书", status: "draft", statusLabel: "草稿", statusTone: "neutral", date: "2025-05-19", dateLabel: "草稿", cost: "—", roi: "—", amount: "—", thumbTone: "neutral", hidden: "周末露营清单 合集 S-0229 图文 小红书 草稿" },
  { id: "a5", name: "办公室咖啡角 · vlog", code: "S-0231", type: "视频", channel: "抖音", status: "published", statusLabel: "已发布", statusTone: "green", date: "2025-05-21", dateLabel: "05-21 发布", cost: "¥178.23", roi: "4.02", amount: "¥716.48", thumbTone: "pink", hidden: "办公室咖啡角 vlog S-0231 视频 抖音 已发布 05-21" },
  { id: "a6", name: "敏感肌防晒 · 测评", code: "S-0224", type: "视频", channel: "视频号", status: "attention", statusLabel: "需关注", statusTone: "red", date: "2025-05-18", dateLabel: "退款率偏高", cost: "¥512.40", roi: "2.14", amount: "¥1,096.54", thumbTone: "red", hidden: "敏感肌防晒 测评 S-0224 视频 视频号 需关注" },
  { id: "a7", name: "小户型收纳 · 改造", code: "S-0219", type: "图文", channel: "小红书", status: "published", statusLabel: "已发布", statusTone: "green", date: "2025-05-17", dateLabel: "05-19 发布", cost: "¥364.10", roi: "4.42", amount: "¥1,609.32", thumbTone: "green", hidden: "小户型收纳 改造 S-0219 图文 小红书 已发布 05-19" }
];
const assetRowsFiltered = computed(() => assetRows.filter((row) => {
  if (appliedAsset.status !== "all" && row.status !== appliedAsset.status) return false;
  if (appliedAsset.platform !== "all" && row.channel !== appliedAsset.platform) return false;
  const start = appliedAsset.dateRange.start;
  const end = appliedAsset.dateRange.end;
  if (start && String(row.date) < start) return false;
  if (end && String(row.date) > end) return false;
  return true;
}));
const assetPageSize = ref(5);
const assetHidden = ref<string[]>([]);
const assetColMenuOpen = ref(false);
const assetColMenu = ref<HTMLElement | null>(null);
const assetLoading = ref(false);
const assetSelected = ref<Array<string | number>>([]);
function applyAssetFilters() {
  appliedAsset.status = assetStatus.value;
  appliedAsset.platform = assetPlatform.value;
  appliedAsset.dateRange = { ...assetDateRange.value };
  showToast({ title: "筛选已应用", message: `当前匹配 ${assetRowsFiltered.value.length} 条素材。`, tone: "blue" });
}
function resetAssetFilters() {
  assetSearch.value = "";
  assetStatus.value = "all";
  assetPlatform.value = "all";
  assetDateRange.value = { start: "2025-05-01", end: "2025-05-31" };
  appliedAsset.status = "all";
  appliedAsset.platform = "all";
  appliedAsset.dateRange = { start: "2025-05-01", end: "2025-05-31" };
  showToast({ title: "筛选已重置", message: "已恢复默认查询条件。", tone: "neutral" });
}
function refreshAssets() {
  assetLoading.value = true;
  window.setTimeout(() => { assetLoading.value = false; showToast({ title: "数据已刷新", message: "最新素材表现数据已同步。", tone: "green" }); }, 650);
}
function toggleAssetColumn(key: string) {
  if (assetHidden.value.includes(key)) assetHidden.value = assetHidden.value.filter((item) => item !== key);
  else {
    if (assetColumns.length - assetHidden.value.length <= 1) return;
    assetHidden.value = [...assetHidden.value, key];
  }
}

const layoutQuery = ref("");
const layoutCat = ref("all");
const layoutCats = [
  { key: "all", label: "全部布局" },
  { key: "app", label: "后台应用" },
  { key: "detail", label: "详情与设置" },
  { key: "marketing", label: "认证与营销" }
];
const layoutMeta: Record<string, { cat: string; keywords: string }> = {
  "layout-dashboard": { cat: "app", keywords: "运营控制台 dashboard 侧边栏 统一工作区 工作台 KPI 图表 发布计划" },
  "layout-detail": { cat: "detail", keywords: "项目详情 工作区 面包屑 标签页 评论 主辅双栏 detail projects" },
  "layout-auth": { cat: "detail", keywords: "登录 认证 账号安全 工作区 security SSO 密码 设备 两步验证" },
  "layout-marketing": { cat: "detail", keywords: "定价 营销 套餐 计费 账单 billing FAQ marketing pricing" }
};
const noLayoutResults = ref(false);
const matchCount = ref(4);
function updateLayoutVisibility() {
  const q = layoutQuery.value.trim().toLowerCase();
  let count = 0;
  Object.entries(layoutMeta).forEach(([id, meta]) => {
    const el = document.getElementById(id) as HTMLElement | null;
    if (!el) return;
    const match = (layoutCat.value === "all" || meta.cat === layoutCat.value) && (!q || `${meta.keywords} ${id}`.toLowerCase().includes(q));
    el.hidden = !match;
    if (match) count++;
  });
  matchCount.value = count;
  noLayoutResults.value = count === 0;
}
watch([layoutQuery, layoutCat], () => nextTick(updateLayoutVisibility));
function resetLayoutFilter() { layoutQuery.value = ""; layoutCat.value = "all"; }
function goTemplates() { router.push("/templates"); }

let spyHandler: (() => void) | null = null;
onMounted(() => {
  const nav = root.value?.querySelector<HTMLElement>(".subnav[data-spy]");
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll<HTMLElement>(".subnav__link"));
  spyHandler = () => {
    let current = links[0];
    links.forEach((link) => {
      const id = link.getAttribute("href")?.slice(1);
      const section = id ? document.getElementById(id) : null;
      if (section && section.getBoundingClientRect().top <= 200) current = link;
    });
    links.forEach((link) => link.classList.toggle("is-active", link === current));
  };
  window.addEventListener("scroll", spyHandler, { passive: true });
  spyHandler();
});
onBeforeUnmount(() => {
  if (spyHandler) window.removeEventListener("scroll", spyHandler);
});
</script>

<template>
  <div ref="root">
    <main class="site" id="main">

    <div class="page">

      <!-- ============================== HERO ============================== -->
      <section class="page-hero">
        <span class="eyebrow">Layouts · 页面布局</span>
        <h1 class="display display--md">把组件放进场景，<br><span class="text-gradient">光才有了秩序。</span></h1>
        <p class="lead">四套页面统一基于 <strong>luma.app / workspace / dashboard</strong> 工作区外壳：左下角账户弹窗承载外观设置与通知入口，主区域承载各自业务内容，并支持全屏预览与移动端适配。</p>
        <div class="hero-meta">
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-layout"></use></svg><b>4</b> 套统一布局</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-monitor"></use></svg><b>全屏预览</b> 一键展开</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-smartphone"></use></svg><b>响应式</b> 桌面 / 移动端</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-mouse-pointer"></use></svg><b>可交互</b> 搜索 / 筛选 / 表单</span>
        </div>

        <div class="layout-index" aria-label="布局快速索引">
          <a class="layout-index__card" href="#layout-dashboard">
            <span class="layout-index__no">01</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-grid"></use></svg>运营控制台</b>
              <span>统一工作区外壳 · KPI · 趋势图 · 发布计划</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
          <a class="layout-index__card" href="#layout-detail">
            <span class="layout-index__no">02</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg>项目详情</b>
              <span>工作区侧栏 · 面包屑 · 标签页 · 主辅双栏</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
          <a class="layout-index__card" href="#layout-auth">
            <span class="layout-index__no">03</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg>账号与安全</b>
              <span>工作区侧栏 · 登录方式 · 两步验证 · 会话设备</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
          <a class="layout-index__card" href="#layout-marketing">
            <span class="layout-index__no">04</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-card"></use></svg>账单与套餐</b>
              <span>工作区侧栏 · 套餐摘要 · 三列定价 · FAQ</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
        </div>
      </section>

      <nav class="subnav" data-spy aria-label="页面布局章节">
        <a class="subnav__link" href="#layout-dashboard">01 运营控制台</a>
        <a class="subnav__link" href="#layout-detail">02 项目详情</a>
        <a class="subnav__link" href="#layout-auth">03 账号与安全</a>
        <a class="subnav__link" href="#layout-marketing">04 账单与套餐</a>
      </nav>

      <LumaCard variant="default" padding="none" class="layouts-filter">
        <div class="layouts-filter__search">
          <LumaSearchInput v-model="layoutQuery" placeholder="搜索布局，例如：工作区、项目、账号、账单…" />
        </div>
        <div class="layouts-filter__cats" role="group" aria-label="布局分类筛选">
          <LumaButton v-for="cat in layoutCats" :key="cat.key" variant="ghost" class="layouts-filter__cat" :class="{ 'is-active': layoutCat === cat.key }" :pressed="layoutCat === cat.key" @click="layoutCat = cat.key">{{ cat.label }}</LumaButton>
        </div>
        <span class="layouts-filter__meta">显示 {{ matchCount }} / 4 套</span>
        <LumaButton variant="outline" icon="box" @click="goTemplates">更多模板 · 12 套</LumaButton>
      </LumaCard>
      <LumaCard variant="default" padding="none" class="layouts-filter-empty" v-if="noLayoutResults">
        <LumaEmpty icon="layout" title="没有匹配的布局模板" description="试试搜索其他关键词，或前往模板库查看 12 套新增业务模板。">
          <LumaButton variant="outline" @click="resetLayoutFilter">重置筛选</LumaButton>
          <LumaButton icon="arrow-right" @click="goTemplates">浏览更多模板</LumaButton>
        </LumaEmpty>
      </LumaCard>

      <div class="layouts-list">

<!-- ======================= 01 运营控制台 ======================= -->
<section class="layout-item" id="layout-dashboard" aria-labelledby="lay-dashboard-title">
  <header class="layout-item__head">
    <div class="layout-item__title-wrap">
      <span class="f-no">01</span>
      <div>
        <h2 class="layout-item__title" id="lay-dashboard-title">运营控制台</h2>
        <p class="layout-item__sub">统一工作区基础布局：左下角账户弹窗承载通知与外观，主区域依次排布极光摘要、4 张核心 KPI、趋势图 / 渠道构成与今日发布计划。</p>
      </div>
    </div>
    <div class="layout-item__tags">
      <LumaTag >统一工作区外壳</LumaTag>
      <LumaTag >4 列栅格</LumaTag>
      <LumaTag >图表卡片</LumaTag>
    </div>
  </header>
  <BrowserFrame url="luma.app / workspace / dashboard" size-label="DESKTOP · 1440" aria-label="页面布局预览" :teleport="false">
      <WorkspaceShell
        active="dashboard"
        kicker="5 月 24 日 · 周五 · 数据更新于 2 分钟前"
        title="早上好，林夏"
        title-icon="sparkles"
        search-placeholder="搜索素材或计划…"
      >
                          <section class="dash-hero" aria-label="本周经营摘要">
                            <div class="dash-hero__copy">
                              <span class="dash-hero__eyebrow"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg>本周经营摘要</span>
                              <h4>成交稳步回升，投产比高出均值 12%</h4>
                              <p>近 7 天净成交 ¥36,820，较上周 +12.4%。「夏日气泡水」贡献了 27% 的成交金额，建议继续加投。</p>
                              <div class="dash-hero__actions">
                                <LumaButton variant="primary" iconRight="arrow-right" data-toast-title="周报已生成" data-toast-message="本周经营摘要已生成，可在报告中心查看。" data-toast-tone="brand">查看周报</LumaButton>
                                <LumaButton variant="ghost" data-toast-title="指标设置" data-toast-message="演示环境：这里可以自定义摘要中展示的指标。" data-toast-tone="brand">调整指标</LumaButton>
                              </div>
                            </div>
                            <div class="dash-hero__visual">
                              <div class="ring" role="img" aria-label="目标完成度 82%">
                                <svg viewBox="0 0 112 112" aria-hidden="true">
                                  <defs>
                                    <linearGradient id="dashRing" x1="0" y1="0" x2="1" y2="1">
                                      <stop offset="0%" class="svg-stop-a"></stop>
                                      <stop offset="100%" class="svg-stop-spark"></stop>
                                    </linearGradient>
                                  </defs>
                                  <circle class="ring__track" cx="56" cy="56" r="44"></circle>
                                  <circle class="ring__bar" cx="56" cy="56" r="44" stroke="url(#dashRing)" stroke-dasharray="276.5" stroke-dashoffset="49.8"></circle>
                                </svg>
                                <span class="ring__value">82%<small>目标完成</small></span>
                              </div>
                              <div class="hero-mini-stats">
                                <div><b>¥36,820</b><span>近 7 天净成交 · +12.4%</span></div>
                                <div><b>4.08</b><span>投产 ROI · 高于均值</span></div>
                                <div><b>84 / 84</b><span>今日发布计划 · 100%</span></div>
                              </div>
                            </div>
                          </section>

                          <section class="dash-kpis" aria-label="核心指标">
                            <div class="kpi" data-tone="brand">
                              <div class="kpi__top">
                                <span class="kpi__label">整体消耗</span>
                                <span class="kpi__icon"><svg class="icon" aria-hidden="true"><use href="#i-card"></use></svg></span>
                              </div>
                              <div class="kpi__value">¥1,945.93</div>
                              <div class="kpi__note">素材交易明细合计</div>
                              <div class="kpi__foot"><span class="kpi__delta"><svg class="icon" aria-hidden="true"><use href="#i-arrow-down"></use></svg>4.2%</span><span>较昨日</span></div>
                            </div>
                            <div class="kpi" data-tone="blue">
                              <div class="kpi__top">
                                <span class="kpi__label">整体成交金额</span>
                                <span class="kpi__icon"><svg class="icon" aria-hidden="true"><use href="#i-trending-up"></use></svg></span>
                              </div>
                              <div class="kpi__value">¥7,948.80</div>
                              <div class="kpi__note">Top 10 素材贡献 63.00%</div>
                              <div class="kpi__foot"><span class="kpi__delta" data-tone="green"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>12.4%</span><span>较上周</span></div>
                            </div>
                            <div class="kpi kpi--hl" data-tone="gold">
                              <div class="kpi__top">
                                <span class="kpi__label">投产 ROI</span>
                                <span class="kpi__icon"><svg class="icon" aria-hidden="true"><use href="#i-target"></use></svg></span>
                              </div>
                              <div class="kpi__value">4.08</div>
                              <div class="kpi__note">整体成交 ÷ 整体消耗 · 不扣退款</div>
                              <div class="kpi__foot"><span class="kpi__delta"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg>高于均值 12%</span></div>
                            </div>
                            <div class="kpi" data-tone="red">
                              <div class="kpi__top">
                                <span class="kpi__label">24h 退款率</span>
                                <span class="kpi__icon"><svg class="icon" aria-hidden="true"><use href="#i-refresh"></use></svg></span>
                              </div>
                              <div class="kpi__value">3.60%</div>
                              <div class="kpi__note">24h 净成交 ¥7,662.33</div>
                              <div class="kpi__foot"><span class="kpi__delta" data-tone="green"><svg class="icon" aria-hidden="true"><use href="#i-arrow-down"></use></svg>0.4%</span><span>较昨日</span></div>
                            </div>
                          </section>

                          <section class="dash-grid" aria-label="趋势与渠道">
                            <LumaCard variant="default" padding="none" class="dash-panel">
                              <div class="card__head">
                                <div>
                                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg>成交与消耗趋势</div>
                                  <p class="card__desc">近 7 天 · 单位：元</p>
                                </div>
                                <div class="chart-legend" aria-hidden="true">
                                  <span><i></i>成交</span><span><i class="is-alt"></i>消耗</span><span><i class="is-dash"></i>目标</span>
                                </div>
                              </div>
                              <div class="dash-chart-wrap">
                                <svg class="dash-chart" viewBox="0 0 560 164" preserveAspectRatio="none" role="img" aria-label="近 7 天成交金额稳步上升，消耗保持平稳">
                                  <defs>
                                    <linearGradient id="dashArea" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="0%" class="svg-stop-a" stop-opacity=".28"></stop>
                                      <stop offset="100%" class="svg-stop-a" stop-opacity="0"></stop>
                                    </linearGradient>
                                    <linearGradient id="dashLine" x1="0" y1="0" x2="1" y2="0">
                                      <stop offset="0%" class="svg-stop-a"></stop>
                                      <stop offset="100%" class="svg-stop-spark"></stop>
                                    </linearGradient>
                                  </defs>
                                  <path class="svg-grid" d="M0 16H560M0 54H560M0 92H560M0 130H560" stroke-width="1" stroke-dasharray="2 4" fill="none"></path>
                                  <path class="svg-target" d="M0 48H560" stroke-width="1.6" stroke-dasharray="5 6" stroke-linecap="round" opacity=".7" fill="none"></path>
                                  <path d="M0 118 C26 114 54 98 93 100 C132 102 154 80 187 82 C220 84 248 68 280 62 C312 56 342 60 373 50 C404 40 438 46 467 38 C496 30 528 34 560 28 L560 164 L0 164 Z" fill="url(#dashArea)"></path>
                                  <path class="svg-alt" d="M0 138 C30 136 58 132 93 134 C132 136 160 126 187 128 C220 130 250 122 280 124 C312 126 344 118 373 120 C404 122 436 114 467 116 C498 118 528 110 560 108" fill="none" stroke-width="2.2" stroke-linecap="round" opacity=".68"></path>
                                  <path d="M0 118 C26 114 54 98 93 100 C132 102 154 80 187 82 C220 84 248 68 280 62 C312 56 342 60 373 50 C404 40 438 46 467 38 C496 30 528 34 560 28" fill="none" stroke="url(#dashLine)" stroke-width="3" stroke-linecap="round"></path>
                                  <circle class="svg-point" cx="560" cy="28" r="4.8" stroke-width="2.4"></circle>
                                </svg>
                                <div class="dash-chart__y" aria-hidden="true"><span>8k</span><span>6k</span><span>4k</span><span>2k</span><span>0</span></div>
                              </div>
                              <div class="dash-chart__x" aria-hidden="true"><span>05-18</span><span>05-19</span><span>05-20</span><span>05-21</span><span>05-22</span><span>05-23</span><span>05-24</span></div>
                            </LumaCard>

                            <LumaCard variant="default" padding="none" class="dash-panel">
                              <div class="card__head">
                                <div>
                                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-pie"></use></svg>渠道贡献</div>
                                  <p class="card__desc">按成交金额占比</p>
                                </div>
                                <LumaIconButton icon="more-horizontal" label="更多渠道操作" />
                              </div>
                              <div class="donut-wrap">
                                <div class="donut" role="img" aria-label="渠道贡献：抖音 46%，小红书 31%，视频号 23%">
                                  <svg viewBox="0 0 120 120" aria-hidden="true">
                                    <defs>
                                      <linearGradient id="donutA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" class="svg-stop-a"></stop><stop offset="100%" class="svg-stop-b"></stop></linearGradient>
                                      <linearGradient id="donutB" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" class="svg-stop-blue-a"></stop><stop offset="100%" class="svg-stop-blue-b"></stop></linearGradient>
                                      <linearGradient id="donutC" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" class="svg-stop-pink-a"></stop><stop offset="100%" class="svg-stop-pink-b"></stop></linearGradient>
                                    </defs>
                                    <circle class="svg-track" cx="60" cy="60" r="42" fill="none" stroke-width="12"></circle>
                                    <circle cx="60" cy="60" r="42" fill="none" stroke="url(#donutA)" stroke-width="12" stroke-linecap="round" stroke-dasharray="102 263.9" stroke-dashoffset="0"></circle>
                                    <circle cx="60" cy="60" r="42" fill="none" stroke="url(#donutB)" stroke-width="12" stroke-linecap="round" stroke-dasharray="62 263.9" stroke-dashoffset="-126"></circle>
                                    <circle cx="60" cy="60" r="42" fill="none" stroke="url(#donutC)" stroke-width="12" stroke-linecap="round" stroke-dasharray="44 263.9" stroke-dashoffset="-208"></circle>
                                  </svg>
                                  <div class="donut__center"><b>¥7,948.80</b><span>总成交金额</span></div>
                                </div>
                                <div class="donut-legend">
                                  <div class="donut-legend__item"><i style="background:var(--brand)"></i>抖音<span>46%</span><b>¥3,656.45</b></div>
                                  <div class="donut-legend__item"><i style="background:var(--blue)"></i>小红书<span>31%</span><b>¥2,464.13</b></div>
                                  <div class="donut-legend__item"><i style="background:var(--pink)"></i>视频号<span>23%</span><b>¥1,828.22</b></div>
                                </div>
                              </div>
                            </LumaCard>
                          </section>

                          <LumaCard variant="default" padding="none" class="dash-bottom" aria-label="今日发布计划">
                            <div class="card__head">
                              <div>
                                <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-calendar"></use></svg>今日发布计划</div>
                                <p class="card__desc">共 84 条 · 已按计划发布</p>
                              </div>
                              <LumaButton variant="link" class="btn--sm" iconRight="arrow-right" data-toast-title="已跳转到发布计划" data-toast-message="演示环境：这里会打开完整的发布计划列表。" data-toast-tone="brand">查看全部</LumaButton>
                            </div>
                            <LumaDataTable
                              compact
                              :show-header="false"
                              :selectable="false"
                              :searchable="false"
                              :page-size="0"
                              :columns="publishColumns"
                              :rows="publishRows"
                            >
                              <template #cell-name="{ row }">
                                <div class="cell-main">
                                  <span class="thumb" :data-tone="row.tone" style="width:28px;height:28px;border-radius:9px"><LumaIcon name="image" /></span>
                                  <div><span class="cell-title">{{ row.name }}</span><span class="cell-sub">{{ row.sub }}</span></div>
                                </div>
                              </template>
                              <template #cell-owner="{ row }">
                                <div class="cell-main"><LumaAvatar :name="String(row.avatar)" :tone="String(row.ownerTone)" size="sm" />{{ row.owner }}</div>
                              </template>
                              <template #cell-status="{ row }">
                                <LumaBadge :tone="String(row.statusTone)" dot>{{ row.status }}</LumaBadge>
                              </template>
                            </LumaDataTable>
                          </LumaCard>
      </WorkspaceShell>
    </BrowserFrame>
</section>

<!-- ======================= 02 项目详情 ======================= -->
<section class="layout-item" id="layout-detail" aria-labelledby="lay-detail-title">
  <header class="layout-item__head">
    <div class="layout-item__title-wrap">
      <span class="f-no">02</span>
      <div>
        <h2 class="layout-item__title" id="lay-detail-title">项目详情</h2>
        <p class="layout-item__sub">工作区内的项目详情页：保留面包屑、极光项目头图、标签页与主辅双栏。切换标签页、勾选任务或在「讨论」里发送一条评论试试。</p>
      </div>
    </div>
    <div class="layout-item__tags">
      <LumaTag >工作区外壳</LumaTag>
      <LumaTag >面包屑</LumaTag>
      <LumaTag >标签页</LumaTag>
      <LumaTag >主辅双栏</LumaTag>
    </div>
  </header>
  <BrowserFrame url="luma.app / workspace / projects/spring-drink" size-label="DESKTOP · 1440" aria-label="页面布局预览" :teleport="false">
      <WorkspaceShell active="projects" kicker="工作区 / 项目 / 春日气泡水推广" title="项目详情" content-class="workspace-detail">
                      <div class="detail-wrap">
                        <nav class="breadcrumbs" aria-label="面包屑">
                          <span>工作台</span>
                          <svg class="icon" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
                          <span>项目</span>
                          <svg class="icon" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
                          <span>春日气泡水推广</span>
                          <svg class="icon" aria-hidden="true"><use href="#i-chevron-right"></use></svg>
                          <span class="breadcrumbs__current">概览</span>
                        </nav>

                        <section class="detail-hero" aria-label="项目概览">
                          <span class="icon-tile icon-tile--lg detail-hero__icon" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-layers"></use></svg></span>
                          <div class="detail-hero__main">
                            <div class="detail-hero__status">
                              <LumaBadge tone="green" dot>进行中</LumaBadge>
                              <LumaTag tone="gold" icon="sparkles">重点计划</LumaTag>
                            </div>
                            <h3>春日气泡水 · 新品推广计划</h3>
                            <p>面向 22–30 岁通勤人群，围绕「0 糖 0 脂」与便携瓶身，在抖音、小红书与视频号进行三阶段种草投放。</p>
                            <div class="detail-meta">
                              <span class="detail-meta__item"><span class="avatar avatar--round avatar--solid" data-tone="brand">林</span>负责人 林夏</span>
                              <span class="detail-meta__item"><svg class="icon" aria-hidden="true"><use href="#i-calendar"></use></svg>05.06 – 06.15</span>
                              <span class="detail-meta__item"><svg class="icon" aria-hidden="true"><use href="#i-layers"></use></svg>3 个渠道 · 12 个素材</span>
                              <span class="detail-meta__item"><svg class="icon" aria-hidden="true"><use href="#i-wallet"></use></svg>预算 ¥60,000</span>
                            </div>
                          </div>
                          <div class="detail-hero__actions">
                            <LumaButton variant="outline" class="btn--sm" icon="link" data-toast-title="分享链接已复制" data-toast-message="https://luma.app/p/spring-drink" data-toast-tone="brand">分享</LumaButton>
                            <LumaButton variant="primary" class="btn--sm" icon="edit" data-toast-title="编辑项目" data-toast-message="演示环境：这里会进入项目编辑模式。" data-toast-tone="brand">编辑</LumaButton>
                            <LumaIconButton icon="more-horizontal" label="更多操作" surface />
                          </div>
                        </section>

                        <LumaTabs v-model="detailTab" :options="detailTabOptions" class="detail-tabs" aria-label="项目视图" />

                        <div class="detail-panels">
                          <!-- 概览 -->
                          <div class="tab-panel is-active" role="tabpanel" v-show="detailTab === 'overview'">
                            <div class="detail-grid">
                              <div class="detail-col">
                                <LumaCard variant="default" padding="none" class="detail-card" aria-label="执行进度">
                                  <div class="card__head">
                                    <div>
                                      <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-target"></use></svg>执行进度</div>
                                      <p class="card__desc">当前处于「投放测试」阶段，预计 2 天后进入放量复盘。</p>
                                    </div>
                                    <LumaBadge tone="brand">68%</LumaBadge>
                                  </div>
                                  <LumaSteps class="steps--mini" :steps="detailSteps" aria-label="执行步骤" />
                                  <div class="steps-progress-row">
                                    <svg class="icon" aria-hidden="true" style="width:15px;height:15px;color:var(--brand)"><use href="#i-activity"></use></svg>
                                    <LumaProgress :value="68" tone="brand" aria-label="项目整体进度" />
                                    <b>68%</b>
                                  </div>
                                  <div class="task-list">
                                    <div v-for="task in detailTasks" :key="task.label" class="task-item" :class="{ 'is-done': task.done }">
                                      <LumaCheckbox v-model="task.done" />
                                      <span class="task-item__label">{{ task.label }}</span>
                                      <span class="task-item__meta">{{ task.meta }}</span>
                                    </div>
                                  </div>
                                </LumaCard>

                                <LumaCard variant="default" padding="none" class="detail-card" aria-label="阶段数据">
                                  <div class="card__head">
                                    <div>
                                      <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg>阶段数据</div>
                                      <p class="card__desc">测试期第 5 天 · 数据更新于 2 分钟前</p>
                                    </div>
                                    <LumaBadge tone="blue">近 7 天</LumaBadge>
                                  </div>
                                  <div class="mini-metrics">
                                    <div class="mini-metric" data-tone="brand"><span>整体消耗</span><b>¥1,945.93</b></div>
                                    <div class="mini-metric" data-tone="blue"><span>整体成交金额</span><b>¥7,948.80</b></div>
                                    <div class="mini-metric" data-tone="gold"><span>投产 ROI</span><b>4.08</b></div>
                                  </div>
                                  <div class="mini-bars" data-tone="brand" aria-hidden="true">
                                    <i style="--h:42%"></i><i style="--h:54%"></i><i style="--h:48%"></i><i style="--h:66%"></i><i style="--h:58%"></i><i style="--h:78%"></i><i style="--h:88%" class="is-muted"></i><i style="--h:80%" class="is-muted"></i><i style="--h:70%" class="is-muted"></i>
                                  </div>
                                </LumaCard>
                              </div>

                              <aside class="detail-col">
                                <LumaCard variant="default" padding="none" class="detail-side-card">
                                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg>项目信息</div>
                                  <div class="detail-owner">
                                    <span class="avatar avatar--round avatar--solid" data-tone="brand">林</span>
                                    <div><b>林夏</b><span>项目负责人 · 投放策略</span></div>
                                  </div>
                                  <dl class="dl">
                                    <dt>开始日期</dt><dd>2025-05-06</dd>
                                    <dt>截止日期</dt><dd>2025-06-15</dd>
                                    <dt>总预算</dt><dd>¥60,000</dd>
                                    <dt>当前阶段</dt><dd><span class="status" data-tone="brand"><span class="status__dot status__dot--pulse"></span>投放测试</span></dd>
                                  </dl>
                                  <div class="tag-row">
                                    <LumaTag tone="brand">新品推广</LumaTag>
                                    <LumaTag tone="gold">重点计划</LumaTag>
                                    <LumaTag >气泡水</LumaTag>
                                    <LumaTag >夏季</LumaTag>
                                  </div>
                                </LumaCard>

                                <LumaCard variant="default" padding="none" class="detail-side-card">
                                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-paperclip"></use></svg>项目文件</div>
                                  <div class="detail-file"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg><b>主视觉 KV 终稿.png</b><span>4.2 MB</span></div>
                                  <div class="detail-file"><svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg><b>投放排期表_v3.xlsx</b><span>86 KB</span></div>
                                  <div class="detail-file"><svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg><b>达人合作报价单.pdf</b><span>1.1 MB</span></div>
                                </LumaCard>

                                <LumaCard variant="default" padding="none" class="detail-side-card">
                                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-activity"></use></svg>最近动态</div>
                                  <div class="timeline">
                                    <div class="timeline__item"><span class="timeline__dot" data-tone="brand"></span><div class="timeline__title"><b>林夏</b> 更新了投放预算</div><div class="timeline__meta">5 分钟前</div></div>
                                    <div class="timeline__item"><span class="timeline__dot" data-tone="green"></span><div class="timeline__title"><b>周予</b> 通过了 3 个素材</div><div class="timeline__meta">27 分钟前</div></div>
                                    <div class="timeline__item"><span class="timeline__dot" data-tone="gold"></span><div class="timeline__title"><b>系统</b> 生成了阶段报告</div><div class="timeline__meta">1 小时前</div></div>
                                  </div>
                                </LumaCard>
                              </aside>
                            </div>
                          </div>

                          <!-- 素材 -->
                          <div class="tab-panel" role="tabpanel" v-show="detailTab === 'assets'">
                            <LumaCard variant="default" padding="none" class="detail-card detail-placeholder">
                              <div class="card__head">
                                <div>
                                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-layers"></use></svg>素材清单</div>
                                  <p class="card__desc">共 12 个素材，8 个已通过审核。</p>
                                </div>
                                <LumaButton variant="outline" class="btn--sm" icon="upload" data-toast-title="上传素材" data-toast-message="演示环境：这里会打开素材上传面板。" data-toast-tone="brand">上传素材</LumaButton>
                              </div>
                              <div class="list">
                                <div class="list-item">
                                  <span class="icon-tile" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span>
                                  <div class="list-item__body"><div class="list-item__title"><span>夏日气泡水 · 15s 种草</span><LumaBadge tone="green" dot>已通过</LumaBadge></div><div class="list-item__desc">抖音 · 视频 · 2,150.40 成交金额</div></div>
                                  <span class="list-item__meta">ROI 5.12</span>
                                </div>
                                <div class="list-item">
                                  <span class="icon-tile" data-tone="blue"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span>
                                  <div class="list-item__body"><div class="list-item__title"><span>通勤包里有什么 · 开箱</span><LumaBadge tone="green" dot>已通过</LumaBadge></div><div class="list-item__desc">小红书 · 图文 · 1,254.87 成交金额</div></div>
                                  <span class="list-item__meta">ROI 4.38</span>
                                </div>
                                <div class="list-item">
                                  <span class="icon-tile" data-tone="gold"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span>
                                  <div class="list-item__body"><div class="list-item__title"><span>早八人的早餐 · 场景</span><LumaBadge tone="gold" dot>审核中</LumaBadge></div><div class="list-item__desc">视频号 · 视频 · 等待品牌方确认</div></div>
                                  <span class="list-item__meta">预计今天</span>
                                </div>
                              </div>
                            </LumaCard>
                          </div>

                          <!-- 数据表现 -->
                          <div class="tab-panel" role="tabpanel" v-show="detailTab === 'data'">
                            <LumaCard variant="default" padding="none" class="detail-card detail-placeholder">
                              <div class="card__head">
                                <div>
                                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg>数据表现</div>
                                  <p class="card__desc">测试期第 5 天 · 成交金额较前一日 +12.4%</p>
                                </div>
                                <LumaBadge tone="green" icon="arrow-up-right">稳步上升</LumaBadge>
                              </div>
                              <div class="mini-metrics">
                                <div class="mini-metric" data-tone="brand"><span>整体消耗</span><b>¥1,945.93</b></div>
                                <div class="mini-metric" data-tone="blue"><span>整体成交金额</span><b>¥7,948.80</b></div>
                                <div class="mini-metric" data-tone="gold"><span>投产 ROI</span><b>4.08</b></div>
                              </div>
                              <div class="mini-bars" data-tone="blue" aria-hidden="true" style="height:104px">
                                <i style="--h:36%"></i><i style="--h:48%"></i><i style="--h:44%"></i><i style="--h:58%"></i><i style="--h:52%"></i><i style="--h:68%"></i><i style="--h:64%"></i><i style="--h:78%"></i><i style="--h:72%"></i><i style="--h:86%" class="is-muted"></i><i style="--h:80%" class="is-muted"></i><i style="--h:90%" class="is-muted"></i>
                              </div>
                            </LumaCard>
                          </div>

                          <!-- 讨论 -->
                          <div class="tab-panel" role="tabpanel" v-show="detailTab === 'discuss'">
                            <LumaCard variant="default" padding="none" class="detail-card">
                              <div class="card__head">
                                <div>
                                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-message"></use></svg>讨论</div>
                                  <p class="card__desc">3 条讨论 · 仅项目成员可见</p>
                                </div>
                                <LumaBadge tone="neutral">3 条</LumaBadge>
                              </div>
                              <div class="comment">
                                <span class="avatar avatar--sm avatar--round avatar--solid" data-tone="brand">林</span>
                                <div class="comment__body">
                                  <div class="comment__meta"><b>林夏</b><span>10 分钟前</span></div>
                                  <div class="comment__text">测试期的 ROI 已经到 4.08，建议把「通勤包开箱」的预算再提高 20%。</div>
                                </div>
                              </div>
                              <div class="comment">
                                <span class="avatar avatar--sm avatar--round" data-tone="blue">周</span>
                                <div class="comment__body">
                                  <div class="comment__meta"><b>周予</b><span>8 分钟前</span></div>
                                  <div class="comment__text">收到，我下午补两条小红书图文，和现有素材做 A/B 对比。</div>
                                </div>
                              </div>
                              <form class="comment__input" data-demo-form data-toast-title="评论已发布" data-toast-message="团队成员将收到你的评论提醒。" data-toast-tone="brand">
                                <LumaInput type="text" placeholder="写下你的想法…" aria-label="评论内容" required />
                                <LumaButton variant="primary" class="btn--sm" icon="send" type="submit">发送</LumaButton>
                              </form>
                            </LumaCard>
                          </div>
                        </div>
                      </div>
      </WorkspaceShell>
    </BrowserFrame>
</section>

<!-- ======================= 03 账号与安全 ======================= -->
<section class="layout-item" id="layout-auth" aria-labelledby="lay-auth-title">
  <header class="layout-item__head">
    <div class="layout-item__title-wrap">
      <span class="f-no">03</span>
      <div>
        <h2 class="layout-item__title" id="lay-auth-title">账号与安全</h2>
        <p class="layout-item__sub">登录与认证重做为工作区安全中心：安全概览、登录方式（密码 / SSO / 通行密钥）、两步验证、登录设备与修改密码表单，全部沿用工作区外壳。</p>
      </div>
    </div>
    <div class="layout-item__tags">
      <LumaTag >工作区外壳</LumaTag>
      <LumaTag >登录与认证</LumaTag>
      <LumaTag >会话设备</LumaTag>
      <LumaTag >两步验证</LumaTag>
    </div>
  </header>
  <BrowserFrame url="luma.app / workspace / security" size-label="DESKTOP · 1440" aria-label="页面布局预览" :teleport="false">
      <WorkspaceShell active="security" kicker="账号与认证 / 安全中心" title="账号与安全" content-class="workspace-security">
        <template #actions>
          <LumaButton variant="outline" icon="shield" data-toast-title="安全检测已重新运行" data-toast-message="当前账号安全评分 92 分，未发现异常登录。" data-toast-tone="green">重新检测
          </LumaButton>
        </template>

        <section class="security-hero" aria-label="账号安全概览">
          <div class="security-hero__copy">
            <span class="dash-hero__eyebrow"><svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg>账号保护中</span>
            <h4>登录与认证已开启 3 项保护</h4>
            <p>企业 SSO、通行密钥与两步验证统一在工作区内管理。离开公共设备时，可随时下线全部会话。</p>
            <div class="security-hero__stats">
              <div><b>92</b><span>安全评分</span></div>
              <div><b>3 / 5</b><span>已启用保护</span></div>
              <div><b>2 台</b><span>活跃设备</span></div>
              <div><b>2 分钟前</b><span>最近一次登录</span></div>
            </div>
          </div>
          <div class="security-hero__visual" aria-hidden="true">
            <span class="security-hero__badge"><svg class="icon"><use href="#i-lock"></use></svg></span>
            <div class="security-hero__note"><b>最近登录</b><span>上海 · Chrome · macOS</span></div>
          </div>
        </section>

        <div class="security-grid">
          <div class="security-col">
            <LumaCard variant="default" padding="none" class="settings-card security-card" aria-label="登录方式">
              <div class="card__head">
                <div>
                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-key"></use></svg>登录方式</div>
                  <p class="card__desc">管理用于登录工作区的凭证与身份提供方。</p>
                </div>
                <LumaBadge tone="green" dot>3 项可用</LumaBadge>
              </div>
              <div class="security-method">
                <span class="icon-tile" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-mail"></use></svg></span>
                <div class="security-method__body">
                  <b>工作邮箱 + 密码</b>
                  <span>linxia@luma.app · 上次修改于 30 天前</span>
                </div>
                <LumaBadge tone="green">已启用</LumaBadge>
                <LumaButton variant="outline" class="btn--sm" data-toast-title="修改密码" data-toast-message="演示环境：在下方表单中更新你的登录密码。" data-toast-tone="brand">修改</LumaButton>
              </div>
              <div class="security-method">
                <span class="icon-tile" data-tone="blue"><svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg></span>
                <div class="security-method__body">
                  <b>企业 SSO</b>
                  <span>通过企业身份提供方登录，已加入 12 位成员</span>
                </div>
                <LumaBadge tone="blue">已连接</LumaBadge>
                <LumaButton variant="outline" class="btn--sm" data-toast-title="SSO 管理" data-toast-message="演示环境：这里会打开 SAML / OIDC 配置面板。" data-toast-tone="blue">管理</LumaButton>
              </div>
              <div class="security-method">
                <span class="icon-tile" data-tone="gold"><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg></span>
                <div class="security-method__body">
                  <b>通行密钥</b>
                  <span>使用设备面容或指纹快速登录，免输密码</span>
                </div>
                <LumaBadge tone="gold">待添加</LumaBadge>
                <LumaButton variant="outline" class="btn--sm" data-toast-title="添加通行密钥" data-toast-message="演示环境：这里会唤起系统通行密钥设置。" data-toast-tone="brand">添加</LumaButton>
              </div>
            </LumaCard>

            <LumaCard variant="default" padding="none" class="settings-card security-card" aria-label="修改密码">
              <div class="card__head">
                <div>
                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>修改登录密码</div>
                  <p class="card__desc">建议使用至少 12 位、包含大小写字母与数字的组合，并定期更换。</p>
                </div>
              </div>
              <form class="security-form" data-demo-form data-toast-title="密码已更新" data-toast-message="新的登录密码已生效，其他设备需要重新登录。" data-toast-tone="green">
                <div class="field">
                  <label class="field__label" for="sec-pw-current">当前密码</label>
                  <LumaInput id="sec-pw-current" password leading-icon="lock" :model-value="'luma-2026'" autocomplete="current-password" required />
                </div>
                <div class="security-form__row">
                  <div class="field">
                    <label class="field__label" for="sec-pw-new">新密码</label>
                    <LumaInput id="sec-pw-new" password leading-icon="key" :model-value="''" placeholder="输入新的登录密码" autocomplete="new-password" minlength="8" required />
                  </div>
                  <div class="field">
                    <label class="field__label" for="sec-pw-confirm">确认新密码</label>
                    <LumaInput id="sec-pw-confirm" password leading-icon="key" :model-value="''" placeholder="再次输入新密码" autocomplete="new-password" minlength="8" required />
                  </div>
                </div>
                <div class="security-form__actions">
                  <span class="demo__note">更新后需在全部设备重新登录</span>
                  <LumaButton variant="primary" icon="check" type="submit">更新密码</LumaButton>
                </div>
              </form>
            </LumaCard>
          </div>

          <aside class="security-col">
            <LumaCard variant="default" padding="none" class="settings-card security-card" aria-label="两步验证">
              <div class="card__head">
                <div>
                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-smartphone"></use></svg>两步验证</div>
                  <p class="card__desc">登录时增加一次性验证码，保护账号免受密码泄露影响。</p>
                </div>
                <LumaBadge tone="green">已开启</LumaBadge>
              </div>
              <div class="security-otp">
                <span class="icon-tile" data-tone="green"><svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg></span>
                <div class="security-otp__body">
                  <b>身份验证器应用</b>
                  <span>已绑定 1 台设备 · 恢复码剩余 8 个</span>
                </div>
              </div>
              <div class="security-code" aria-hidden="true">
                <span>8</span><span>4</span><span>2</span><span>1</span><i></i><span>9</span><span>7</span>
              </div>
              <div class="security-card__actions">
                <LumaButton variant="outline" class="btn--sm" data-toast-title="恢复码" data-toast-message="演示环境：这里会下载一次性恢复码。" data-toast-tone="brand">下载恢复码</LumaButton>
                <LumaButton variant="ghost" class="btn--sm" data-toast-title="重新配置两步验证" data-toast-message="演示环境：这里会显示新的绑定二维码。" data-toast-tone="gold">重新配置</LumaButton>
              </div>
            </LumaCard>

            <LumaCard variant="default" padding="none" class="settings-card security-card" aria-label="登录设备">
              <div class="card__head">
                <div>
                  <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-monitor"></use></svg>登录设备</div>
                  <p class="card__desc">以下设备最近 30 天内登录过你的工作区。</p>
                </div>
                <LumaButton variant="link" class="btn--sm" data-toast-title="已下线其他设备" data-toast-message="除当前设备外，其余会话均已失效。" data-toast-tone="red">全部下线</LumaButton>
              </div>
              <div class="security-device">
                <span class="icon-tile" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-monitor"></use></svg></span>
                <div class="security-device__body">
                  <div class="security-device__title"><b>MacBook Pro · Chrome</b><LumaBadge tone="green">当前设备</LumaBadge></div>
                  <span>上海 · macOS 15 · 最近活跃：刚刚</span>
                </div>
                <LumaIconButton icon="more-horizontal" label="更多设备操作" data-toast-title="当前设备" data-toast-message="当前设备无法下线自身会话。" data-toast-tone="neutral" />
              </div>
              <div class="security-device">
                <span class="icon-tile" data-tone="blue"><svg class="icon" aria-hidden="true"><use href="#i-smartphone"></use></svg></span>
                <div class="security-device__body">
                  <div class="security-device__title"><b>iPhone 15 Pro · Luma App</b></div>
                  <span>杭州 · iOS 18 · 最近活跃：18 分钟前</span>
                </div>
                <LumaButton variant="ghost" class="btn--sm" data-toast-title="设备已下线" data-toast-message="iPhone 15 Pro 的会话已失效。" data-toast-tone="neutral">下线</LumaButton>
              </div>
              <div class="security-device">
                <span class="icon-tile" data-tone="neutral"><svg class="icon" aria-hidden="true"><use href="#i-globe"></use></svg></span>
                <div class="security-device__body">
                  <div class="security-device__title"><b>Safari · macOS</b></div>
                  <span>北京 · 最近活跃：3 天前</span>
                </div>
                <LumaButton variant="ghost" class="btn--sm" data-toast-title="设备已下线" data-toast-message="该浏览器的会话已失效。" data-toast-tone="neutral">下线</LumaButton>
              </div>
            </LumaCard>
          </aside>
        </div>
      </WorkspaceShell>
    </BrowserFrame>
</section>

<!-- ======================= 04 账单与套餐 ======================= -->
<section class="layout-item" id="layout-marketing" aria-labelledby="lay-marketing-title">
  <header class="layout-item__head">
    <div class="layout-item__title-wrap">
      <span class="f-no">04</span>
      <div>
        <h2 class="layout-item__title" id="lay-marketing-title">账单与套餐</h2>
        <p class="layout-item__sub">定价与营销重做为工作区账单页：当前套餐摘要、月付 / 年付切换、三列套餐卡与常见问题手风琴，全部沿用工作区外壳。</p>
      </div>
    </div>
    <div class="layout-item__tags">
      <LumaTag >工作区外壳</LumaTag>
      <LumaTag >套餐摘要</LumaTag>
      <LumaTag >三列定价</LumaTag>
      <LumaTag >FAQ 手风琴</LumaTag>
    </div>
  </header>
  <BrowserFrame url="luma.app / workspace / billing" size-label="DESKTOP · 1440" aria-label="页面布局预览" :teleport="false">
      <WorkspaceShell active="billing" kicker="工作区 / 账单与套餐" title="账单与套餐" content-class="workspace-billing">
        <div class="billing-page" data-billing-scope>
          <section class="billing-summary" aria-label="当前套餐摘要">
            <div class="billing-summary__copy">
              <span class="dash-hero__eyebrow"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg>当前方案 · 14 天试用中</span>
              <h4>团队版 · 12 位成员协作中</h4>
              <p>试用将于 2025 年 6 月 8 日结束，到期后可继续按月或按年订阅。期间不影响已发布内容与历史数据。</p>
              <div class="billing-summary__stats">
                <div><b>12 / 20</b><span>已用成员席位</span></div>
                <div><b>18.2 万</b><span>本月曝光额度</span></div>
                <div><b>¥0</b><span>下次扣款</span></div>
              </div>
            </div>
            <div class="billing-summary__actions">
              <LumaButton variant="outline" icon="file" data-toast-title="发票与账单" data-toast-message="演示环境：这里会打开历史账单与发票列表。" data-toast-tone="brand">管理账单</LumaButton>
              <LumaButton variant="primary" icon="rocket" data-toast-title="当前已是团队版" data-toast-message="演示环境：可在下方对比并切换其他方案。" data-toast-tone="green">查看升级选项</LumaButton>
            </div>
          </section>

          <section class="billing-head" aria-label="方案对比">
            <span class="eyebrow">Pricing · 方案对比</span>
            <h4>为增长团队打造的<span class="text-gradient">光感工作台</span></h4>
            <p>从第一张 KPI 卡片到跨团队协作，Luma 用同一套柔光语言连接素材、计划与数据。按需选择方案，随时升级或取消。</p>
            <div class="mk-billing">
              <LumaSegmented v-model="billingCycle" :options="billingOptions" aria-label="付费周期" />
              <span class="mk-billing__note">{{ billingNote }}</span>
            </div>
          </section>

          <section class="pricing-grid" aria-label="套餐对比">
            <LumaPriceCard
              v-for="plan in plans"
              :key="plan.name"
              :name="plan.name"
              :description="plan.description"
              :price="billingCycle === 'monthly' ? plan.monthly : plan.yearly"
              :period="plan.period"
              :features="plan.features"
              :tone="plan.tone"
              :badge="plan.badge"
              :highlight="plan.highlight"
              :free="plan.free"
              :action-label="plan.actionLabel"
              :action-variant="plan.actionVariant"
            />
          </section>

          <section class="mk-faq" aria-label="常见问题">
            <h4>常见问题</h4>
            <LumaCollapse v-model="faqKeys" :items="faqItems" accordion />
          </section>
        </div>
      </WorkspaceShell>
    </BrowserFrame>
</section>
      </div>
    </div>
    </main>

    <footer class="site-footer">

    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <span class="brand-mark brand-mark--sm" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
        </span>
        <span>Luma Design System · 柔光渐层</span>
      </div>
      <nav class="site-footer__links" aria-label="页脚导航">
        <a href="/">总览</a>
        <a href="/foundations">设计基础</a>
        <a href="/components">组件库</a>
      </nav>
      <span>© <span data-year>2026</span> Luma · Vue 3 + Vite + TypeScript 构建</span>
    </div>
    </footer>
  </div>
</template>
