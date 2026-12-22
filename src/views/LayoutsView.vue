<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import UserMenu from "@/components/layout/UserMenu.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import LumaEmpty from "@/components/ui/LumaEmpty.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import { useLayoutEnhancements } from "@/composables/useLayoutEnhancements";

const root = ref<HTMLElement | null>(null);
const router = useRouter();
useLayoutEnhancements(root);

const layoutQuery = ref("");
const layoutCat = ref("all");
const layoutCats = [
  { key: "all", label: "全部布局" },
  { key: "app", label: "后台应用" },
  { key: "detail", label: "详情与设置" },
  { key: "marketing", label: "认证与营销" }
];
const layoutMeta: Record<string, { cat: string; keywords: string }> = {
  "layout-dashboard": { cat: "app", keywords: "运营控制台 dashboard 侧边栏 工作台 KPI 图表 发布计划" },
  "layout-table": { cat: "app", keywords: "数据列表 素材库 顶部导航 筛选 表格 画廊 table" },
  "layout-detail": { cat: "detail", keywords: "项目详情 面包屑 标签页 评论 主辅双栏 detail" },
  "layout-settings": { cat: "detail", keywords: "设置 表单 个人资料 侧栏 开关 保存 settings" },
  "layout-auth": { cat: "marketing", keywords: "登录 认证 注册 找回密码 SSO auth login" },
  "layout-marketing": { cat: "marketing", keywords: "定价 营销 套餐 计费 FAQ marketing pricing" }
};
const noLayoutResults = ref(false);
const matchCount = ref(6);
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
        <p class="lead">六套常见业务页面，覆盖<strong>侧边栏应用、顶部导航、主辅双栏、设置表单、分屏登录与定价营销</strong>。每套布局都支持全屏预览与移动端适配，页面内的按钮、搜索、筛选、标签页与开关均可直接交互。</p>
        <div class="hero-meta">
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-layout"></use></svg><b>6</b> 套页面模板</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-monitor"></use></svg><b>全屏预览</b> 一键展开</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-smartphone"></use></svg><b>响应式</b> 桌面 / 移动端</span>
          <span class="meta-pill"><svg class="icon" aria-hidden="true"><use href="#i-mouse-pointer"></use></svg><b>可交互</b> 搜索 / 筛选 / 表单</span>
        </div>

        <div class="layout-index" aria-label="布局快速索引">
          <a class="layout-index__card" href="#layout-dashboard">
            <span class="layout-index__no">01</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-grid"></use></svg>运营控制台</b>
              <span>侧边栏壳 · KPI 卡片 · 趋势图 · 发布计划</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
          <a class="layout-index__card" href="#layout-table">
            <span class="layout-index__no">02</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-table"></use></svg>数据列表</b>
              <span>顶部导航 · 筛选工具栏 · 可搜索表格</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
          <a class="layout-index__card" href="#layout-detail">
            <span class="layout-index__no">03</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg>项目详情</b>
              <span>面包屑 · 极光头图 · 标签页 · 主辅双栏</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
          <a class="layout-index__card" href="#layout-settings">
            <span class="layout-index__no">04</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-settings"></use></svg>设置与表单</b>
              <span>设置侧栏 · 分组表单 · 开关列表 · 保存栏</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
          <a class="layout-index__card" href="#layout-auth">
            <span class="layout-index__no">05</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>登录与认证</b>
              <span>分屏布局 · 品牌极光 · SSO · 单列表单</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
          <a class="layout-index__card" href="#layout-marketing">
            <span class="layout-index__no">06</span>
            <span class="layout-index__body">
              <b><svg class="icon" aria-hidden="true"><use href="#i-rocket"></use></svg>定价与营销</b>
              <span>顶部导航 · 居中 Hero · 三列定价 · FAQ</span>
            </span>
            <svg class="icon layout-index__arrow" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
          </a>
        </div>
      </section>

      <nav class="subnav" data-spy aria-label="页面布局章节">
        <a class="subnav__link" href="#layout-dashboard">01 运营控制台</a>
        <a class="subnav__link" href="#layout-table">02 数据列表</a>
        <a class="subnav__link" href="#layout-detail">03 项目详情</a>
        <a class="subnav__link" href="#layout-settings">04 设置与表单</a>
        <a class="subnav__link" href="#layout-auth">05 登录与认证</a>
        <a class="subnav__link" href="#layout-marketing">06 定价与营销</a>
      </nav>

      <div class="card layouts-filter">
        <div class="layouts-filter__search">
          <LumaSearchInput v-model="layoutQuery" placeholder="搜索布局，例如：看板、登录、表格、设置…" />
        </div>
        <div class="layouts-filter__cats" role="group" aria-label="布局分类筛选">
          <button v-for="cat in layoutCats" :key="cat.key" class="layouts-filter__cat" :class="{ 'is-active': layoutCat === cat.key }" type="button" :aria-pressed="layoutCat === cat.key ? 'true' : 'false'" @click="layoutCat = cat.key">{{ cat.label }}</button>
        </div>
        <span class="layouts-filter__meta">显示 {{ matchCount }} / 6 套</span>
        <LumaButton variant="outline" icon="box" @click="goTemplates">更多模板 · 12 套</LumaButton>
      </div>
      <div v-if="noLayoutResults" class="card layouts-filter-empty">
        <LumaEmpty icon="layout" title="没有匹配的布局模板" description="试试搜索其他关键词，或前往模板库查看 12 套新增业务模板。">
          <LumaButton variant="outline" @click="resetLayoutFilter">重置筛选</LumaButton>
          <LumaButton icon="arrow-right" @click="goTemplates">浏览更多模板</LumaButton>
        </LumaEmpty>
      </div>

      <div class="layouts-list">

        <!-- ======================= 01 运营控制台 ======================= -->
        <section class="layout-item" id="layout-dashboard" aria-labelledby="lay-dash-title">
          <header class="layout-item__head">
            <div class="layout-item__title-wrap">
              <span class="f-no">01</span>
              <div>
                <h2 class="layout-item__title" id="lay-dash-title">运营控制台</h2>
                <p class="layout-item__sub">侧边栏应用壳承载导航与账户，主区域依次排布极光摘要、4 张核心 KPI、趋势图 / 渠道构成与今日发布计划。</p>
              </div>
            </div>
            <div class="layout-item__tags">
              <span class="tag">侧边栏壳</span>
              <span class="tag">4 列栅格</span>
              <span class="tag">图表卡片</span>
            </div>
          </header>
          <div class="browser">
            <div class="browser__bar">
              <div class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="browser__url"><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>luma.app / workspace / dashboard</div>
              <div class="browser__actions">
                <span class="browser__size">DESKTOP · 1440</span>
                <button class="browser__expand" type="button" data-expand aria-expanded="false">
                  <svg class="icon" aria-hidden="true"><use href="#i-maximize"></use></svg><span>全屏预览</span>
                </button>
              </div>
            </div>
            <div class="browser__viewport">
              <div class="app app--dashboard">
                <aside class="app-side" aria-label="运营控制台侧边导航">
                  <div class="brand">
                    <span class="brand-mark" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
                    </span>
                    <span class="brand-word">Luma<small>运营台</small></span>
                  </div>

                  <nav class="side-nav" aria-label="工作台模块">
                    <span class="side-nav__label">工作台</span>
                    <span class="side-link is-active" aria-current="page"><svg class="icon" aria-hidden="true"><use href="#i-grid"></use></svg>数据总览<span class="side-badge">3</span></span>
                    <span class="side-link"><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg>数据分析</span>
                    <span class="side-link"><svg class="icon" aria-hidden="true"><use href="#i-layers"></use></svg>素材库<span class="side-badge">121</span></span>
                    <span class="side-link"><svg class="icon" aria-hidden="true"><use href="#i-calendar"></use></svg>发布计划</span>
                    <span class="side-nav__label">协作</span>
                    <span class="side-link"><svg class="icon" aria-hidden="true"><use href="#i-users"></use></svg>团队与权限</span>
                    <span class="side-link"><svg class="icon" aria-hidden="true"><use href="#i-settings"></use></svg>工作区设置</span>
                    <span class="side-link"><svg class="icon" aria-hidden="true"><use href="#i-message"></use></svg>消息中心<span class="side-badge side-badge--dot" aria-label="有新消息"></span></span>
                  </nav>

                  <div class="side-plan">
                    <div class="side-plan__row"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg>本月额度<b>72%</b></div>
                    <div class="progress" data-tone="brand" role="progressbar" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" aria-label="本月额度使用">
                      <span class="progress__bar" style="width:72%"></span>
                    </div>
                    <p>已用 18.2 万 / 25 万次曝光</p>
                    <button class="btn btn--outline btn--block" type="button" data-toast-title="升级套餐" data-toast-message="演示环境：这里会打开套餐对比。" data-toast-tone="brand">升级套餐</button>
                  </div>

                  <UserMenu variant="side" />
                </aside>

                <div class="app-main">
                  <header class="app-top">
                    <div class="app-top__hello">
                      <span class="app-mobile-brand">
                        <span class="brand-mark brand-mark--sm" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
                        </span>Luma
                      </span>
                      <span class="app-kicker">5 月 24 日 · 周五 · 数据更新于 2 分钟前</span>
                      <h3>早上好，林夏<svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg></h3>
                    </div>
                    <div class="app-top__right">
                      <div class="app-search"><svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg><span>搜索素材或计划…</span><span class="kbd">⌘K</span></div>
                      <button class="icon-btn icon-btn--surface has-dot" type="button" aria-label="通知" data-tip="3 条未读通知"><svg class="icon" aria-hidden="true"><use href="#i-bell"></use></svg></button>
                      <UserMenu variant="avatar" />
                    </div>
                  </header>

                  <div class="app-content">
                    <section class="dash-hero" aria-label="本周经营摘要">
                      <div class="dash-hero__copy">
                        <span class="dash-hero__eyebrow"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg>本周经营摘要</span>
                        <h4>成交稳步回升，投产比高出均值 12%</h4>
                        <p>近 7 天净成交 ¥36,820，较上周 +12.4%。「夏日气泡水」贡献了 27% 的成交金额，建议继续加投。</p>
                        <div class="dash-hero__actions">
                          <button class="btn btn--primary" type="button" data-toast-title="周报已生成" data-toast-message="本周经营摘要已生成，可在报告中心查看。" data-toast-tone="brand">查看周报<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg></button>
                          <button class="btn btn--ghost" type="button" data-toast-title="指标设置" data-toast-message="演示环境：这里可以自定义摘要中展示的指标。" data-toast-tone="brand">调整指标</button>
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
                      <div class="card dash-panel">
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
                      </div>

                      <div class="card dash-panel">
                        <div class="card__head">
                          <div>
                            <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-pie"></use></svg>渠道贡献</div>
                            <p class="card__desc">按成交金额占比</p>
                          </div>
                          <button class="icon-btn icon-btn--sm" type="button" aria-label="更多渠道操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button>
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
                      </div>
                    </section>

                    <section class="card dash-bottom" aria-label="今日发布计划">
                      <div class="card__head">
                        <div>
                          <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-calendar"></use></svg>今日发布计划</div>
                          <p class="card__desc">共 84 条 · 已按计划发布</p>
                        </div>
                        <button class="btn btn--link btn--sm" type="button" data-toast-title="已跳转到发布计划" data-toast-message="演示环境：这里会打开完整的发布计划列表。" data-toast-tone="brand">查看全部<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg></button>
                      </div>
                      <div class="table-wrap">
                        <table class="table table--compact">
                          <thead>
                            <tr><th>素材</th><th>渠道</th><th>负责人</th><th>发布时间</th><th>状态</th></tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><div class="cell-main"><span class="thumb" data-tone="brand" style="width:28px;height:28px;border-radius:9px"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">夏日气泡水 · 15s 种草</span><span class="cell-sub">S-0241 · 视频</span></div></div></td>
                              <td>抖音</td>
                              <td><div class="cell-main"><span class="avatar avatar--round" data-tone="blue" style="width:24px;height:24px;border-radius:50%;font-size:9px">周</span>周予</div></td>
                              <td class="u-num">09:30</td>
                              <td><span class="badge" data-tone="green"><span class="badge__dot"></span>已发布</span></td>
                            </tr>
                            <tr>
                              <td><div class="cell-main"><span class="thumb" data-tone="blue" style="width:28px;height:28px;border-radius:9px"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">通勤包里有什么 · 开箱</span><span class="cell-sub">S-0238 · 图文</span></div></div></td>
                              <td>小红书</td>
                              <td><div class="cell-main"><span class="avatar avatar--round avatar--solid" data-tone="brand" style="width:24px;height:24px;border-radius:50%;font-size:9px">林</span>林夏</div></td>
                              <td class="u-num">12:00</td>
                              <td><span class="badge" data-tone="green"><span class="badge__dot"></span>已发布</span></td>
                            </tr>
                            <tr>
                              <td><div class="cell-main"><span class="thumb" data-tone="gold" style="width:28px;height:28px;border-radius:9px"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">早八人的早餐 · 场景</span><span class="cell-sub">S-0235 · 视频</span></div></div></td>
                              <td>视频号</td>
                              <td><div class="cell-main"><span class="avatar avatar--round" data-tone="pink" style="width:24px;height:24px;border-radius:50%;font-size:9px">苏</span>苏禾</div></td>
                              <td class="u-num">18:00</td>
                              <td><span class="badge" data-tone="gold"><span class="badge__dot"></span>待发布</span></td>
                            </tr>
                            <tr>
                              <td><div class="cell-main"><span class="thumb" data-tone="pink" style="width:28px;height:28px;border-radius:9px"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">周末露营清单 · 合集</span><span class="cell-sub">S-0229 · 图文</span></div></div></td>
                              <td>小红书</td>
                              <td><div class="cell-main"><span class="avatar avatar--round" data-tone="blue" style="width:24px;height:24px;border-radius:50%;font-size:9px">周</span>周予</div></td>
                              <td class="u-num">20:00</td>
                              <td><span class="badge" data-tone="blue"><span class="badge__dot"></span>已排期</span></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ======================= 02 数据列表 ======================= -->
        <section class="layout-item" id="layout-table" aria-labelledby="lay-table-title">
          <header class="layout-item__head">
            <div class="layout-item__title-wrap">
              <span class="f-no">02</span>
              <div>
                <h2 class="layout-item__title" id="lay-table-title">数据列表 · 素材库</h2>
                <p class="layout-item__sub">顶部导航壳 + 四格统计条 + 可搜索、可按状态筛选的数据表格。搜索「气泡水」或切换状态标签试试。</p>
              </div>
            </div>
            <div class="layout-item__tags">
              <span class="tag">顶部导航壳</span>
              <span class="tag">筛选工具栏</span>
              <span class="tag">可交互表格</span>
            </div>
          </header>
          <div class="browser">
            <div class="browser__bar">
              <div class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="browser__url"><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>luma.app / library / assets</div>
              <div class="browser__actions">
                <span class="browser__size">DESKTOP · 1440</span>
                <button class="browser__expand" type="button" data-expand aria-expanded="false">
                  <svg class="icon" aria-hidden="true"><use href="#i-maximize"></use></svg><span>全屏预览</span>
                </button>
              </div>
            </div>
            <div class="browser__viewport">
              <div class="app app-table">
                <header class="app-topnav">
                  <div class="brand">
                    <span class="brand-mark" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
                    </span>
                    <span class="brand-word">Luma<small>素材库</small></span>
                  </div>
                  <nav class="topnav-links" aria-label="顶部导航示例">
                    <span class="topnav-link"><svg class="icon" aria-hidden="true"><use href="#i-grid"></use></svg>工作台</span>
                    <span class="topnav-link is-active" aria-current="page"><svg class="icon" aria-hidden="true"><use href="#i-layers"></use></svg>素材库</span>
                    <span class="topnav-link"><svg class="icon" aria-hidden="true"><use href="#i-calendar"></use></svg>发布计划</span>
                    <span class="topnav-link"><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg>数据报告</span>
                  </nav>
                  <div class="topnav-right">
                    <button class="icon-btn icon-btn--surface has-dot" type="button" aria-label="通知"><svg class="icon" aria-hidden="true"><use href="#i-bell"></use></svg></button>
                    <UserMenu variant="topnav" />
                  </div>
                </header>

                <div class="table-main">
                  <div class="table-head">
                    <div>
                      <span class="app-kicker">素材管理</span>
                      <h3>素材库</h3>
                      <p>管理、筛选并追踪全部投放素材的表现。</p>
                    </div>
                    <div class="table-head__actions">
                      <button class="btn btn--outline" type="button" data-toast-title="导入素材" data-toast-message="演示环境：这里会打开批量导入面板。" data-toast-tone="brand">
                        <svg class="icon" aria-hidden="true"><use href="#i-upload"></use></svg>导入
                      </button>
                      <button class="btn btn--primary" type="button" data-toast-title="新建素材" data-toast-message="演示环境：这里会打开新建素材表单。" data-toast-tone="brand">
                        <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>新建素材
                      </button>
                    </div>
                  </div>

                  <div class="stats-strip">
                    <div class="stat-mini" data-tone="brand">
                      <span class="stat-mini__icon"><svg class="icon" aria-hidden="true"><use href="#i-layers"></use></svg></span>
                      <div><b>121</b><span>全部有效素材</span></div>
                    </div>
                    <div class="stat-mini" data-tone="green">
                      <span class="stat-mini__icon"><svg class="icon" aria-hidden="true"><use href="#i-check-circle"></use></svg></span>
                      <div><b>64</b><span>有成交素材</span></div>
                    </div>
                    <div class="stat-mini" data-tone="blue">
                      <span class="stat-mini__icon"><svg class="icon" aria-hidden="true"><use href="#i-target"></use></svg></span>
                      <div><b>4.08</b><span>平均投产 ROI</span></div>
                    </div>
                    <div class="stat-mini" data-tone="gold">
                      <span class="stat-mini__icon"><svg class="icon" aria-hidden="true"><use href="#i-activity"></use></svg></span>
                      <div><b>84</b><span>今日已发布</span></div>
                    </div>
                  </div>

                  <div class="card table-card" data-table-root>
                    <div class="table-toolbar">
                      <div class="search-box">
                        <svg class="input__icon icon" aria-hidden="true"><use href="#i-search"></use></svg>
                        <input class="input" type="search" data-table-search placeholder="搜索素材名称或平台…" aria-label="搜索素材">
                      </div>
                      <div class="chip-filter" role="group" aria-label="按状态筛选">
                        <button class="chip is-active" type="button" data-filter="all" aria-pressed="true">全部<span class="chip__count">7</span></button>
                        <button class="chip" type="button" data-filter="published" aria-pressed="false">已发布<span class="chip__count">4</span></button>
                        <button class="chip" type="button" data-filter="review" aria-pressed="false">审核中<span class="chip__count">1</span></button>
                        <button class="chip" type="button" data-filter="draft" aria-pressed="false">草稿<span class="chip__count">1</span></button>
                        <button class="chip" type="button" data-filter="attention" aria-pressed="false">需关注<span class="chip__count">1</span></button>
                      </div>
                      <button class="btn btn--outline btn--sm" type="button" data-toast-title="更多筛选" data-toast-message="演示环境：这里会展开渠道、负责人与时间范围筛选。" data-toast-tone="brand">
                        <svg class="icon" aria-hidden="true"><use href="#i-sliders"></use></svg>筛选
                      </button>
                    </div>

                    <div class="table-wrap">
                      <table class="table" data-filter-table>
                        <thead>
                          <tr>
                            <th class="col-check"><input class="check__input" type="checkbox" data-check-all aria-label="全选当前列表"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span></th>
                            <th>素材</th>
                            <th>渠道</th>
                            <th>状态</th>
                            <th class="num">消耗</th>
                            <th class="num">ROI</th>
                            <th class="num">成交金额</th>
                            <th class="col-actions"><span class="sr-only">操作</span></th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr data-status="published" data-search="夏日气泡水 15s 种草 S-0241 视频 抖音 已发布">
                            <td class="col-check"><input class="check__input" type="checkbox" data-row-check aria-label="选择 夏日气泡水"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span></td>
                            <td><div class="cell-main"><span class="thumb" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">夏日气泡水 · 15s 种草</span><span class="cell-sub">S-0241 · 视频 · 05-24 发布</span></div></div></td>
                            <td><span class="tag">抖音</span></td>
                            <td><span class="badge" data-tone="green"><span class="badge__dot"></span>已发布</span></td>
                            <td class="num">¥420.00</td>
                            <td class="num"><b style="color:var(--ink-900)">5.12</b></td>
                            <td class="num">¥2,150.40</td>
                            <td class="col-actions"><button class="icon-btn icon-btn--sm" type="button" aria-label="更多操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button></td>
                          </tr>
                          <tr data-status="published" data-search="通勤包里有什么 开箱 S-0238 图文 小红书 已发布">
                            <td class="col-check"><input class="check__input" type="checkbox" data-row-check aria-label="选择 通勤包里有什么"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span></td>
                            <td><div class="cell-main"><span class="thumb" data-tone="blue"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">通勤包里有什么 · 开箱</span><span class="cell-sub">S-0238 · 图文 · 05-23 发布</span></div></div></td>
                            <td><span class="tag">小红书</span></td>
                            <td><span class="badge" data-tone="green"><span class="badge__dot"></span>已发布</span></td>
                            <td class="num">¥286.50</td>
                            <td class="num"><b style="color:var(--ink-900)">4.38</b></td>
                            <td class="num">¥1,254.87</td>
                            <td class="col-actions"><button class="icon-btn icon-btn--sm" type="button" aria-label="更多操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button></td>
                          </tr>
                          <tr data-status="review" data-search="早八人的早餐 场景 S-0235 视频 视频号 审核中">
                            <td class="col-check"><input class="check__input" type="checkbox" data-row-check aria-label="选择 早八人的早餐"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span></td>
                            <td><div class="cell-main"><span class="thumb" data-tone="gold"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">早八人的早餐 · 场景</span><span class="cell-sub">S-0235 · 视频 · 待审核</span></div></div></td>
                            <td><span class="tag">视频号</span></td>
                            <td><span class="badge" data-tone="gold"><span class="badge__dot"></span>审核中</span></td>
                            <td class="num">¥150.00</td>
                            <td class="num"><b style="color:var(--ink-900)">3.26</b></td>
                            <td class="num">¥489.00</td>
                            <td class="col-actions"><button class="icon-btn icon-btn--sm" type="button" aria-label="更多操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button></td>
                          </tr>
                          <tr data-status="draft" data-search="周末露营清单 合集 S-0229 图文 小红书 草稿">
                            <td class="col-check"><input class="check__input" type="checkbox" data-row-check aria-label="选择 周末露营清单"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span></td>
                            <td><div class="cell-main"><span class="thumb" data-tone="neutral"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">周末露营清单 · 合集</span><span class="cell-sub">S-0229 · 图文 · 草稿</span></div></div></td>
                            <td><span class="tag">小红书</span></td>
                            <td><span class="badge" data-tone="neutral"><span class="badge__dot"></span>草稿</span></td>
                            <td class="num" style="color:var(--text-tertiary)">—</td>
                            <td class="num" style="color:var(--text-tertiary)">—</td>
                            <td class="num" style="color:var(--text-tertiary)">—</td>
                            <td class="col-actions"><button class="icon-btn icon-btn--sm" type="button" aria-label="更多操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button></td>
                          </tr>
                          <tr data-status="published" data-search="办公室咖啡角 vlog S-0231 视频 抖音 已发布">
                            <td class="col-check"><input class="check__input" type="checkbox" data-row-check aria-label="选择 办公室咖啡角"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span></td>
                            <td><div class="cell-main"><span class="thumb" data-tone="pink"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">办公室咖啡角 · vlog</span><span class="cell-sub">S-0231 · 视频 · 05-21 发布</span></div></div></td>
                            <td><span class="tag">抖音</span></td>
                            <td><span class="badge" data-tone="green"><span class="badge__dot"></span>已发布</span></td>
                            <td class="num">¥178.23</td>
                            <td class="num"><b style="color:var(--ink-900)">4.02</b></td>
                            <td class="num">¥716.48</td>
                            <td class="col-actions"><button class="icon-btn icon-btn--sm" type="button" aria-label="更多操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button></td>
                          </tr>
                          <tr data-status="attention" data-search="敏感肌防晒 测评 S-0224 视频 视频号 需关注">
                            <td class="col-check"><input class="check__input" type="checkbox" data-row-check aria-label="选择 敏感肌防晒"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span></td>
                            <td><div class="cell-main"><span class="thumb" data-tone="red"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">敏感肌防晒 · 测评</span><span class="cell-sub">S-0224 · 视频 · 退款率偏高</span></div></div></td>
                            <td><span class="tag">视频号</span></td>
                            <td><span class="badge" data-tone="red"><span class="badge__dot"></span>需关注</span></td>
                            <td class="num">¥512.40</td>
                            <td class="num"><b style="color:var(--red-deep)">2.14</b></td>
                            <td class="num">¥1,096.54</td>
                            <td class="col-actions"><button class="icon-btn icon-btn--sm" type="button" aria-label="更多操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button></td>
                          </tr>
                          <tr data-status="published" data-search="小户型收纳 改造 S-0219 图文 小红书 已发布">
                            <td class="col-check"><input class="check__input" type="checkbox" data-row-check aria-label="选择 小户型收纳"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span></td>
                            <td><div class="cell-main"><span class="thumb" data-tone="green"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span><div><span class="cell-title">小户型收纳 · 改造</span><span class="cell-sub">S-0219 · 图文 · 05-19 发布</span></div></div></td>
                            <td><span class="tag">小红书</span></td>
                            <td><span class="badge" data-tone="green"><span class="badge__dot"></span>已发布</span></td>
                            <td class="num">¥364.10</td>
                            <td class="num"><b style="color:var(--ink-900)">4.42</b></td>
                            <td class="num">¥1,609.32</td>
                            <td class="col-actions"><button class="icon-btn icon-btn--sm" type="button" aria-label="更多操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button></td>
                          </tr>
                          <tr class="table-empty" data-empty-row hidden>
                            <td colspan="8">
                              <div class="table-empty__inner">
                                <svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg>
                                <span>没有符合条件的素材，试试清空搜索或切换状态。</span>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div class="table-foot">
                      <span>显示 <b data-visible-count style="color:var(--ink-900)">7</b> 条，共 121 条 · 已选 <b data-selected-count style="color:var(--ink-900)">0</b> 项</span>
                      <nav class="pagination" data-pagination="simple" data-current-page="1" data-page-count="18" aria-label="素材列表分页">
                        <button class="page-btn" type="button" data-page-prev aria-label="上一页"><svg class="icon" aria-hidden="true"><use href="#i-chevron-left"></use></svg></button>
                        <span class="u-num demo__note" data-pagination-label style="padding:0 8px">第 1 / 18 页</span>
                        <button class="page-btn" type="button" data-page-next aria-label="下一页"><svg class="icon" aria-hidden="true"><use href="#i-chevron-right"></use></svg></button>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ======================= 03 项目详情 ======================= -->
        <section class="layout-item" id="layout-detail" aria-labelledby="lay-detail-title">
          <header class="layout-item__head">
            <div class="layout-item__title-wrap">
              <span class="f-no">03</span>
              <div>
                <h2 class="layout-item__title" id="lay-detail-title">项目详情</h2>
                <p class="layout-item__sub">面包屑 + 极光项目头图 + 标签页 + 主辅双栏。切换标签页、勾选任务或在「讨论」里发送一条评论试试。</p>
              </div>
            </div>
            <div class="layout-item__tags">
              <span class="tag">面包屑</span>
              <span class="tag">标签页</span>
              <span class="tag">主辅双栏</span>
            </div>
          </header>
          <div class="browser">
            <div class="browser__bar">
              <div class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="browser__url"><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>luma.app / projects / spring-drink</div>
              <div class="browser__actions">
                <span class="browser__size">DESKTOP · 1440</span>
                <button class="browser__expand" type="button" data-expand aria-expanded="false">
                  <svg class="icon" aria-hidden="true"><use href="#i-maximize"></use></svg><span>全屏预览</span>
                </button>
              </div>
            </div>
            <div class="browser__viewport">
              <div class="app app--detail">
                <header class="detail-topbar">
                  <div class="detail-topbar__left">
                    <div class="brand">
                      <span class="brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
                      </span>
                      <span class="brand-word">Luma<small>项目</small></span>
                    </div>
                    <span class="detail-back"><svg class="icon" aria-hidden="true"><use href="#i-chevron-left"></use></svg>返回项目列表</span>
                  </div>
                  <div class="detail-topbar__right">
                    <button class="icon-btn icon-btn--surface has-dot" type="button" aria-label="通知"><svg class="icon" aria-hidden="true"><use href="#i-bell"></use></svg></button>
                    <UserMenu variant="avatar" />
                  </div>
                </header>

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
                        <span class="badge" data-tone="green"><span class="badge__dot"></span>进行中</span>
                        <span class="tag tag--soft" data-tone="gold"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg>重点计划</span>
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
                      <button class="btn btn--outline btn--sm" type="button" data-toast-title="分享链接已复制" data-toast-message="https://luma.app/p/spring-drink" data-toast-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-link"></use></svg>分享</button>
                      <button class="btn btn--primary btn--sm" type="button" data-toast-title="编辑项目" data-toast-message="演示环境：这里会进入项目编辑模式。" data-toast-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-edit"></use></svg>编辑</button>
                      <button class="icon-btn icon-btn--surface" type="button" aria-label="更多操作"><svg class="icon" aria-hidden="true"><use href="#i-more-horizontal"></use></svg></button>
                    </div>
                  </section>

                  <div class="tabs detail-tabs" data-tabs="detail-tabs" role="tablist" aria-label="项目视图">
                    <button class="tab is-active" type="button" role="tab" aria-selected="true" data-tab="overview"><svg class="icon" aria-hidden="true"><use href="#i-pie"></use></svg>概览</button>
                    <button class="tab" type="button" role="tab" aria-selected="false" data-tab="assets" tabindex="-1">素材<span class="tab__count">12</span></button>
                    <button class="tab" type="button" role="tab" aria-selected="false" data-tab="data" tabindex="-1">数据表现</button>
                    <button class="tab" type="button" role="tab" aria-selected="false" data-tab="discuss" tabindex="-1">讨论<span class="tab__count">3</span></button>
                  </div>

                  <div class="detail-panels">
                    <!-- 概览 -->
                    <div class="tab-panel is-active" role="tabpanel" data-tab-group="detail-tabs" data-tab-panel="overview">
                      <div class="detail-grid">
                        <div class="detail-col">
                          <section class="card detail-card" aria-label="执行进度">
                            <div class="card__head">
                              <div>
                                <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-target"></use></svg>执行进度</div>
                                <p class="card__desc">当前处于「投放测试」阶段，预计 2 天后进入放量复盘。</p>
                              </div>
                              <span class="badge" data-tone="brand">68%</span>
                            </div>
                            <div class="steps steps--mini" role="list" aria-label="执行步骤">
                              <div class="step is-done" role="listitem">
                                <span class="step__dot"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg></span>
                                <div class="step__body"><span class="step__title">策略确认</span><span class="step__desc">05.06 完成</span></div>
                                <span class="step__line"></span>
                              </div>
                              <div class="step is-done" role="listitem">
                                <span class="step__dot"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg></span>
                                <div class="step__body"><span class="step__title">素材制作</span><span class="step__desc">05.12 完成</span></div>
                                <span class="step__line"></span>
                              </div>
                              <div class="step is-active" role="listitem" aria-current="step">
                                <span class="step__dot">3</span>
                                <div class="step__body"><span class="step__title">投放测试</span><span class="step__desc">进行中 · 2 天</span></div>
                                <span class="step__line"></span>
                              </div>
                              <div class="step" role="listitem">
                                <span class="step__dot">4</span>
                                <div class="step__body"><span class="step__title">放量复盘</span><span class="step__desc">06.15 开始</span></div>
                              </div>
                            </div>
                            <div class="steps-progress-row">
                              <svg class="icon" aria-hidden="true" style="width:15px;height:15px;color:var(--brand)"><use href="#i-activity"></use></svg>
                              <div class="progress" data-tone="brand" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100" aria-label="项目整体进度"><span class="progress__bar" style="width:68%"></span></div>
                              <b>68%</b>
                            </div>
                            <div class="task-list">
                              <label class="task-item is-done">
                                <input class="check__input" type="checkbox" checked><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span>
                                <span class="task-item__label">确认三阶段预算分配</span>
                                <span class="task-item__meta">05.08</span>
                              </label>
                              <label class="task-item is-done">
                                <input class="check__input" type="checkbox" checked><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span>
                                <span class="task-item__label">完成 12 个素材的脚本与审核</span>
                                <span class="task-item__meta">05.12</span>
                              </label>
                              <label class="task-item">
                                <input class="check__input" type="checkbox"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span>
                                <span class="task-item__label">根据测试数据调整出价策略</span>
                                <span class="task-item__meta">05.26 截止</span>
                              </label>
                              <label class="task-item">
                                <input class="check__input" type="checkbox"><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span>
                                <span class="task-item__label">准备放量复盘模板</span>
                                <span class="task-item__meta">06.10 截止</span>
                              </label>
                            </div>
                          </section>

                          <section class="card detail-card" aria-label="阶段数据">
                            <div class="card__head">
                              <div>
                                <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg>阶段数据</div>
                                <p class="card__desc">测试期第 5 天 · 数据更新于 2 分钟前</p>
                              </div>
                              <span class="badge badge--outline" data-tone="blue">近 7 天</span>
                            </div>
                            <div class="mini-metrics">
                              <div class="mini-metric" data-tone="brand"><span>整体消耗</span><b>¥1,945.93</b></div>
                              <div class="mini-metric" data-tone="blue"><span>整体成交金额</span><b>¥7,948.80</b></div>
                              <div class="mini-metric" data-tone="gold"><span>投产 ROI</span><b>4.08</b></div>
                            </div>
                            <div class="mini-bars" data-tone="brand" aria-hidden="true">
                              <i style="--h:42%"></i><i style="--h:54%"></i><i style="--h:48%"></i><i style="--h:66%"></i><i style="--h:58%"></i><i style="--h:78%"></i><i style="--h:88%" class="is-muted"></i><i style="--h:80%" class="is-muted"></i><i style="--h:70%" class="is-muted"></i>
                            </div>
                          </section>
                        </div>

                        <aside class="detail-col">
                          <section class="card detail-side-card">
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
                              <span class="tag tag--soft" data-tone="brand">新品推广</span>
                              <span class="tag tag--soft" data-tone="gold">重点计划</span>
                              <span class="tag">气泡水</span>
                              <span class="tag">夏季</span>
                            </div>
                          </section>

                          <section class="card detail-side-card">
                            <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-paperclip"></use></svg>项目文件</div>
                            <div class="detail-file"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg><b>主视觉 KV 终稿.png</b><span>4.2 MB</span></div>
                            <div class="detail-file"><svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg><b>投放排期表_v3.xlsx</b><span>86 KB</span></div>
                            <div class="detail-file"><svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg><b>达人合作报价单.pdf</b><span>1.1 MB</span></div>
                          </section>

                          <section class="card detail-side-card">
                            <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-activity"></use></svg>最近动态</div>
                            <div class="timeline">
                              <div class="timeline__item"><span class="timeline__dot" data-tone="brand"></span><div class="timeline__title"><b>林夏</b> 更新了投放预算</div><div class="timeline__meta">5 分钟前</div></div>
                              <div class="timeline__item"><span class="timeline__dot" data-tone="green"></span><div class="timeline__title"><b>周予</b> 通过了 3 个素材</div><div class="timeline__meta">27 分钟前</div></div>
                              <div class="timeline__item"><span class="timeline__dot" data-tone="gold"></span><div class="timeline__title"><b>系统</b> 生成了阶段报告</div><div class="timeline__meta">1 小时前</div></div>
                            </div>
                          </section>
                        </aside>
                      </div>
                    </div>

                    <!-- 素材 -->
                    <div class="tab-panel" role="tabpanel" data-tab-group="detail-tabs" data-tab-panel="assets" hidden>
                      <div class="card detail-card detail-placeholder">
                        <div class="card__head">
                          <div>
                            <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-layers"></use></svg>素材清单</div>
                            <p class="card__desc">共 12 个素材，8 个已通过审核。</p>
                          </div>
                          <button class="btn btn--outline btn--sm" type="button" data-toast-title="上传素材" data-toast-message="演示环境：这里会打开素材上传面板。" data-toast-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-upload"></use></svg>上传素材</button>
                        </div>
                        <div class="list">
                          <div class="list-item">
                            <span class="icon-tile" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span>
                            <div class="list-item__body"><div class="list-item__title"><span>夏日气泡水 · 15s 种草</span><span class="badge" data-tone="green"><span class="badge__dot"></span>已通过</span></div><div class="list-item__desc">抖音 · 视频 · 2,150.40 成交金额</div></div>
                            <span class="list-item__meta">ROI 5.12</span>
                          </div>
                          <div class="list-item">
                            <span class="icon-tile" data-tone="blue"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span>
                            <div class="list-item__body"><div class="list-item__title"><span>通勤包里有什么 · 开箱</span><span class="badge" data-tone="green"><span class="badge__dot"></span>已通过</span></div><div class="list-item__desc">小红书 · 图文 · 1,254.87 成交金额</div></div>
                            <span class="list-item__meta">ROI 4.38</span>
                          </div>
                          <div class="list-item">
                            <span class="icon-tile" data-tone="gold"><svg class="icon" aria-hidden="true"><use href="#i-image"></use></svg></span>
                            <div class="list-item__body"><div class="list-item__title"><span>早八人的早餐 · 场景</span><span class="badge" data-tone="gold"><span class="badge__dot"></span>审核中</span></div><div class="list-item__desc">视频号 · 视频 · 等待品牌方确认</div></div>
                            <span class="list-item__meta">预计今天</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- 数据表现 -->
                    <div class="tab-panel" role="tabpanel" data-tab-group="detail-tabs" data-tab-panel="data" hidden>
                      <div class="card detail-card detail-placeholder">
                        <div class="card__head">
                          <div>
                            <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-chart"></use></svg>数据表现</div>
                            <p class="card__desc">测试期第 5 天 · 成交金额较前一日 +12.4%</p>
                          </div>
                          <span class="badge" data-tone="green"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>稳步上升</span>
                        </div>
                        <div class="mini-metrics">
                          <div class="mini-metric" data-tone="brand"><span>整体消耗</span><b>¥1,945.93</b></div>
                          <div class="mini-metric" data-tone="blue"><span>整体成交金额</span><b>¥7,948.80</b></div>
                          <div class="mini-metric" data-tone="gold"><span>投产 ROI</span><b>4.08</b></div>
                        </div>
                        <div class="mini-bars" data-tone="blue" aria-hidden="true" style="height:104px">
                          <i style="--h:36%"></i><i style="--h:48%"></i><i style="--h:44%"></i><i style="--h:58%"></i><i style="--h:52%"></i><i style="--h:68%"></i><i style="--h:64%"></i><i style="--h:78%"></i><i style="--h:72%"></i><i style="--h:86%" class="is-muted"></i><i style="--h:80%" class="is-muted"></i><i style="--h:90%" class="is-muted"></i>
                        </div>
                      </div>
                    </div>

                    <!-- 讨论 -->
                    <div class="tab-panel" role="tabpanel" data-tab-group="detail-tabs" data-tab-panel="discuss" hidden>
                      <div class="card detail-card">
                        <div class="card__head">
                          <div>
                            <div class="card__title"><svg class="icon" aria-hidden="true"><use href="#i-message"></use></svg>讨论</div>
                            <p class="card__desc">3 条讨论 · 仅项目成员可见</p>
                          </div>
                          <span class="badge badge--outline" data-tone="neutral">3 条</span>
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
                          <input class="input" type="text" placeholder="写下你的想法…" aria-label="评论内容" required>
                          <button class="btn btn--primary btn--sm" type="submit"><svg class="icon" aria-hidden="true"><use href="#i-send"></use></svg>发送</button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ======================= 04 设置与表单 ======================= -->
        <section class="layout-item" id="layout-settings" aria-labelledby="lay-settings-title">
          <header class="layout-item__head">
            <div class="layout-item__title-wrap">
              <span class="f-no">04</span>
              <div>
                <h2 class="layout-item__title" id="lay-settings-title">设置与表单</h2>
                <p class="layout-item__sub">设置分组侧栏 + 分组表单卡片 + 开关列表 + 底部保存栏。修改简介可实时看到字数统计，点击保存会触发轻提示。</p>
              </div>
            </div>
            <div class="layout-item__tags">
              <span class="tag">分组表单</span>
              <span class="tag">设置侧栏</span>
              <span class="tag">开关列表</span>
            </div>
          </header>
          <div class="browser">
            <div class="browser__bar">
              <div class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="browser__url"><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>luma.app / settings / profile</div>
              <div class="browser__actions">
                <span class="browser__size">DESKTOP · 1440</span>
                <button class="browser__expand" type="button" data-expand aria-expanded="false">
                  <svg class="icon" aria-hidden="true"><use href="#i-maximize"></use></svg><span>全屏预览</span>
                </button>
              </div>
            </div>
            <div class="browser__viewport">
              <div class="app app--settings">
                <header class="app-settings-top">
                  <div class="brand">
                    <span class="brand-mark" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
                    </span>
                    <span class="brand-word">Luma<small>设置</small></span>
                  </div>
                  <div class="settings-top__right">
                    <span class="settings-back"><svg class="icon" aria-hidden="true"><use href="#i-chevron-left"></use></svg>返回工作台</span>
                    <button class="icon-btn icon-btn--surface" type="button" aria-label="帮助中心" data-tip="帮助中心"><svg class="icon" aria-hidden="true"><use href="#i-help-circle"></use></svg></button>
                    <UserMenu variant="avatar" />
                  </div>
                </header>

                <div class="settings-wrap">
                  <aside class="settings-side" aria-label="设置导航">
                    <span class="settings-side__label">账号</span>
                    <span class="settings-link is-active" aria-current="page"><svg class="icon" aria-hidden="true"><use href="#i-user"></use></svg>个人资料</span>
                    <span class="settings-link"><svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg>账号安全</span>
                    <span class="settings-side__label">偏好</span>
                    <span class="settings-link"><svg class="icon" aria-hidden="true"><use href="#i-sun"></use></svg>外观与主题</span>
                    <span class="settings-link"><svg class="icon" aria-hidden="true"><use href="#i-bell"></use></svg>通知设置</span>
                    <span class="settings-side__label">团队</span>
                    <span class="settings-link"><svg class="icon" aria-hidden="true"><use href="#i-users"></use></svg>成员与权限</span>
                    <span class="settings-link"><svg class="icon" aria-hidden="true"><use href="#i-card"></use></svg>账单与套餐</span>
                    <UserMenu variant="settings" class="settings-user-wrap" />
                  </aside>

                  <div class="settings-main">
                    <div class="settings-head">
                      <h3>个人资料</h3>
                      <p>管理你的公开信息、头像与界面偏好，修改会同步到全部设备。</p>
                    </div>

                    <section class="card settings-card" aria-label="基本信息">
                      <div class="settings-card__head">
                        <h4>基本信息</h4>
                        <p>这些信息会展示在团队成员列表与评论中。</p>
                      </div>
                      <div class="avatar-edit">
                        <span class="avatar avatar--xl avatar--round avatar--solid" data-tone="brand">林</span>
                        <div class="avatar-edit__body">
                          <b>个人头像</b>
                          <span>推荐 256 × 256 的 PNG 或 JPG，不超过 2 MB。</span>
                          <div class="avatar-edit__actions">
                            <button class="btn btn--outline" type="button" data-toast-title="更换头像" data-toast-message="演示环境：这里会打开本地文件选择。" data-toast-tone="brand">上传新头像</button>
                            <button class="btn btn--ghost" type="button" data-toast-title="已移除头像" data-toast-message="演示环境：将恢复为默认首字母头像。" data-toast-tone="neutral">移除</button>
                          </div>
                        </div>
                      </div>
                      <div class="settings-form-grid">
                        <div class="field">
                          <label class="field__label" for="set-name">姓名</label>
                          <input class="input" id="set-name" type="text" value="林夏">
                        </div>
                        <div class="field">
                          <label class="field__label" for="set-title">职位</label>
                          <input class="input" id="set-title" type="text" value="投放策略负责人">
                        </div>
                        <div class="field">
                          <label class="field__label" for="set-email">工作邮箱</label>
                          <input class="input" id="set-email" type="email" value="linxia@luma.app">
                        </div>
                        <div class="field">
                          <label class="field__label" for="set-phone">手机号</label>
                          <input class="input" id="set-phone" type="text" value="138 **** 6621">
                        </div>
                        <div class="field field--full">
                          <div class="field__label">
                            <label class="field__label-text" for="set-bio">个人简介</label>
                            <span class="field__count" data-counter-for="set-bio">0 / 120</span>
                          </div>
                          <textarea class="input textarea" id="set-bio" maxlength="120" data-counter placeholder="介绍一下你负责的业务方向…">专注内容投放与增长策略，喜欢把复杂的数据讲成清晰的故事。</textarea>
                        </div>
                      </div>
                    </section>

                    <section class="card settings-card" aria-label="界面与通知偏好">
                      <div class="settings-card__head">
                        <h4>界面与通知偏好</h4>
                        <p>根据你的工作节奏调整柔光效果与消息提醒。</p>
                      </div>
                      <div class="switch-row">
                        <div><div class="switch-row__title">柔光动效</div><div class="switch-row__desc">在页面切换与悬停时保留细腻的过渡动画</div></div>
                        <label class="switch" aria-label="柔光动效"><input class="switch__input" type="checkbox" checked><span class="switch__track"></span></label>
                      </div>
                      <div class="switch-row">
                        <div><div class="switch-row__title">每周经营摘要</div><div class="switch-row__desc">每周一 09:00 通过邮件发送上周表现</div></div>
                        <label class="switch" aria-label="每周经营摘要"><input class="switch__input" type="checkbox" checked><span class="switch__track"></span></label>
                      </div>
                      <div class="switch-row">
                        <div><div class="switch-row__title">异常退款提醒</div><div class="switch-row__desc">退款率超过近 30 日均值时立即通知</div></div>
                        <label class="switch" aria-label="异常退款提醒"><input class="switch__input" type="checkbox" checked><span class="switch__track"></span></label>
                      </div>
                      <div class="switch-row">
                        <div><div class="switch-row__title">仅工作日免打扰</div><div class="switch-row__desc">周末与法定节假日暂停非紧急推送</div></div>
                        <label class="switch" aria-label="仅工作日免打扰"><input class="switch__input" type="checkbox"><span class="switch__track"></span></label>
                      </div>
                    </section>

                    <div class="settings-foot">
                      <span class="settings-foot__hint"><svg class="icon" aria-hidden="true"><use href="#i-check-circle"></use></svg>所有更改已自动保存到本地草稿</span>
                      <div class="settings-foot__actions">
                        <button class="btn btn--ghost" type="button" data-toast-title="已放弃更改" data-toast-message="表单已恢复到上次保存的内容。" data-toast-tone="neutral">取消</button>
                        <button class="btn btn--primary" type="button" data-toast-title="设置已保存" data-toast-message="你的个人资料与偏好已同步到所有设备。" data-toast-tone="green"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>保存更改</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ======================= 05 登录与认证 ======================= -->
        <section class="layout-item" id="layout-auth" aria-labelledby="lay-auth-title">
          <header class="layout-item__head">
            <div class="layout-item__title-wrap">
              <span class="f-no">05</span>
              <div>
                <h2 class="layout-item__title" id="lay-auth-title">登录与认证</h2>
                <p class="layout-item__sub">左右分屏：左侧是品牌极光画布与玻璃指标卡，右侧是单列登录表单。密码可见性切换与表单提交均可交互。</p>
              </div>
            </div>
            <div class="layout-item__tags">
              <span class="tag">分屏布局</span>
              <span class="tag">品牌极光</span>
              <span class="tag">单列表单</span>
            </div>
          </header>
          <div class="browser">
            <div class="browser__bar">
              <div class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="browser__url"><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>luma.app / login</div>
              <div class="browser__actions">
                <span class="browser__size">DESKTOP · 1440</span>
                <button class="browser__expand" type="button" data-expand aria-expanded="false">
                  <svg class="icon" aria-hidden="true"><use href="#i-maximize"></use></svg><span>全屏预览</span>
                </button>
              </div>
            </div>
            <div class="browser__viewport">
              <div class="app app--auth">
                <aside class="auth-art" aria-label="Luma 品牌介绍">
                  <div class="brand brand--light">
                    <span class="brand-mark" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
                    </span>
                    <span class="brand-word">Luma<small>柔光渐层</small></span>
                  </div>

                  <div class="auth-art__quote">
                    <h3>让每一次投放，<br>都有光可循。</h3>
                    <p>一个工作台，串联素材、计划与数据。用柔和的界面语言，把复杂决策变得清晰。</p>
                    <div class="auth-art__features">
                      <div class="auth-art__feature"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>6 种语义色相，关键指标一眼锁定</div>
                      <div class="auth-art__feature"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>KPI、趋势与渠道贡献实时同步</div>
                      <div class="auth-art__feature"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>全部页面适配桌面与移动端</div>
                    </div>
                  </div>

                  <div class="auth-float" aria-hidden="true">
                    <div class="auth-float__top"><span>本周投产 ROI</span><span><i></i>实时同步</span></div>
                    <div class="auth-float__value">4.08<small>高于均值 12%</small></div>
                    <div class="auth-float__chart">
                      <i style="--h:38%"></i><i style="--h:54%"></i><i style="--h:46%"></i><i style="--h:68%"></i><i style="--h:60%"></i><i style="--h:82%"></i><i style="--h:94%" class="is-active"></i>
                    </div>
                  </div>

                  <div class="auth-art__review">
                    <div class="avatar-stack" aria-hidden="true">
                      <span class="avatar avatar--sm avatar--round" data-tone="brand">林</span>
                      <span class="avatar avatar--sm avatar--round" data-tone="blue">周</span>
                      <span class="avatar avatar--sm avatar--round" data-tone="pink">苏</span>
                      <span class="avatar-stack__more" style="width:28px;height:28px;font-size:10px">+6</span>
                    </div>
                    <p><b>已服务 2,400+ 增长团队</b>平均 3 天完成从素材上传到首次复盘</p>
                  </div>
                </aside>

                <div class="auth-main">
                  <div class="auth-form">
                    <div class="auth-form__brand brand">
                      <span class="brand-mark brand-mark--sm" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
                      </span>
                      <span class="brand-word">Luma<small>柔光渐层</small></span>
                    </div>
                    <h3>欢迎回来</h3>
                    <p class="auth-form__lead">登录你的 Luma 工作区，继续管理素材、计划与数据。</p>

                    <div class="auth-sso">
                      <button class="btn btn--outline" type="button" data-toast-title="企业 SSO 登录" data-toast-message="演示环境：这里会跳转到企业身份提供方。" data-toast-tone="brand">
                        <svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg>企业 SSO
                      </button>
                      <button class="btn btn--outline" type="button" data-toast-title="通行密钥登录" data-toast-message="演示环境：这里会唤起系统通行密钥。" data-toast-tone="brand">
                        <svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>通行密钥
                      </button>
                    </div>

                    <div class="auth-divider">或使用工作邮箱登录</div>

                    <form data-demo-form data-toast-title="登录成功" data-toast-message="欢迎回来，林夏。正在进入你的工作台…" data-toast-tone="green">
                      <div class="auth-fields">
                        <div class="field">
                          <label class="field__label" for="auth-email">工作邮箱</label>
                          <div class="input-wrap input-wrap--leading">
                            <svg class="input__icon icon" aria-hidden="true"><use href="#i-mail"></use></svg>
                            <input class="input" id="auth-email" type="email" value="linxia@luma.app" autocomplete="username" required>
                          </div>
                        </div>
                        <div class="field">
                          <label class="field__label" for="auth-pw">密码</label>
                          <div class="input-wrap input-wrap--leading input-wrap--trailing">
                            <svg class="input__icon icon" aria-hidden="true"><use href="#i-lock"></use></svg>
                            <input class="input" id="auth-pw" type="password" value="luma-2026" autocomplete="current-password" minlength="6" required>
                            <button class="input__action" type="button" data-password-toggle aria-label="显示密码">
                              <svg class="icon" aria-hidden="true"><use href="#i-eye"></use></svg>
                            </button>
                          </div>
                        </div>
                      </div>
                      <div class="auth-row">
                        <label class="check"><input class="check__input" type="checkbox" checked><span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"/><path class="check__dash" d="M4.2 8h7.6"/></svg></span><span class="check__text">记住这台设备</span></label>
                        <button class="btn btn--link btn--sm" type="button" data-toast-title="重置密码" data-toast-message="演示环境：重置链接会发送到你的工作邮箱。" data-toast-tone="brand">忘记密码？</button>
                      </div>
                      <button class="btn btn--primary btn--block" type="submit">登录工作台<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg></button>
                    </form>

                    <p class="auth-foot">还没有账号？<button class="btn btn--link btn--sm" type="button" data-toast-title="开始免费试用" data-toast-message="演示环境：这里会进入 14 天免费试用注册流程。" data-toast-tone="brand">免费试用 14 天</button></p>
                    <p class="auth-legal">登录即表示你同意《服务条款》与《隐私政策》。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ======================= 06 定价与营销 ======================= -->
        <section class="layout-item" id="layout-marketing" aria-labelledby="lay-marketing-title">
          <header class="layout-item__head">
            <div class="layout-item__title-wrap">
              <span class="f-no">06</span>
              <div>
                <h2 class="layout-item__title" id="lay-marketing-title">定价与营销</h2>
                <p class="layout-item__sub">透明顶栏 + 居中 Hero + 三列定价卡（中间方案以柔光色调突出）+ 常见问题手风琴。切换月付 / 年付可实时更新价格。</p>
              </div>
            </div>
            <div class="layout-item__tags">
              <span class="tag">顶部导航</span>
              <span class="tag">三列定价</span>
              <span class="tag">FAQ 手风琴</span>
            </div>
          </header>
          <div class="browser">
            <div class="browser__bar">
              <div class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="browser__url"><svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>luma.app / pricing</div>
              <div class="browser__actions">
                <span class="browser__size">DESKTOP · 1440</span>
                <button class="browser__expand" type="button" data-expand aria-expanded="false">
                  <svg class="icon" aria-hidden="true"><use href="#i-maximize"></use></svg><span>全屏预览</span>
                </button>
              </div>
            </div>
            <div class="browser__viewport">
              <div class="app app--marketing" data-billing-scope>
                <header class="mk-top">
                  <div class="brand">
                    <span class="brand-mark" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
                    </span>
                    <span class="brand-word">Luma<small>柔光渐层</small></span>
                  </div>
                  <nav class="mk-nav" aria-label="营销页导航">
                    <a class="is-active" href="#layout-marketing">方案</a>
                    <a href="#layout-marketing">产品</a>
                    <a href="#layout-marketing">客户故事</a>
                    <a href="#layout-marketing">帮助</a>
                  </nav>
                  <div class="mk-top__right">
                    <span class="mk-login">登录</span>
                    <button class="btn btn--primary" type="button" data-toast-title="开始免费试用" data-toast-message="演示环境：这里会进入注册流程。" data-toast-tone="brand">免费开始</button>
                  </div>
                </header>

                <div class="mk-main">
                  <section class="mk-hero" aria-label="方案介绍">
                    <span class="eyebrow eyebrow--center">Pricing · 方案与定价</span>
                    <h3>为增长团队打造的<br><span class="text-gradient">光感工作台</span></h3>
                    <p>从第一张 KPI 卡片到跨团队协作，Luma 用同一套柔光语言连接素材、计划与数据。按需选择方案，随时升级或取消。</p>
                    <div class="mk-billing">
                      <div class="segmented segmented--sm" data-billing-toggle role="group" aria-label="付费周期">
                        <button class="segmented__btn is-active" type="button" data-billing-option="monthly" data-billing-note-text="按月灵活付费，随时取消" aria-pressed="true">月付</button>
                        <button class="segmented__btn" type="button" data-billing-option="yearly" data-billing-note-text="年付立省 20%" aria-pressed="false">年付</button>
                      </div>
                      <span class="mk-billing__note" data-billing-note>按月灵活付费，随时取消</span>
                    </div>
                  </section>

                  <section class="pricing-grid" aria-label="套餐对比">
                    <article class="price-card" data-tone="neutral">
                      <div class="price-card__name">基础版</div>
                      <p class="price-card__desc">适合个人创作者与刚开始尝试投放的小团队。</p>
                      <div class="price-card__price"><b data-monthly="¥0" data-yearly="¥0">¥0</b><span>/ 月</span></div>
                      <button class="btn btn--outline" type="button" data-toast-title="已选择基础版" data-toast-message="演示环境：基础版无需付费，可直接开始使用。" data-toast-tone="brand">免费开始</button>
                      <div class="price-card__divider"></div>
                      <ul class="price-card__features">
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>最多 3 个投放计划</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>10 个有效素材额度</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>基础 KPI 看板</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>7 天数据留存</li>
                      </ul>
                    </article>

                    <article class="price-card price-card--featured" data-tone="brand">
                      <span class="badge badge--solid price-card__badge" data-tone="brand"><svg class="icon" aria-hidden="true"><use href="#i-sparkles"></use></svg>最受欢迎</span>
                      <div class="price-card__name">团队版</div>
                      <p class="price-card__desc">适合需要协同与完整数据看板的增长团队。</p>
                      <div class="price-card__price"><b data-monthly="¥199" data-yearly="¥159">¥199</b><span>/ 月 · 每位成员</span></div>
                      <button class="btn btn--primary" type="button" data-toast-title="团队版试用已开通" data-toast-message="14 天免费试用已开启，无需绑定信用卡。" data-toast-tone="green">开始 14 天试用</button>
                      <div class="price-card__divider"></div>
                      <ul class="price-card__features">
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>无限投放计划与素材</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>完整柔光 KPI 与趋势看板</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>团队协作与权限管理</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>自动周报与异常提醒</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>365 天数据留存</li>
                      </ul>
                    </article>

                    <article class="price-card" data-tone="gold">
                      <div class="price-card__name">企业版</div>
                      <p class="price-card__desc">适合多品牌、多区域与有合规要求的组织。</p>
                      <div class="price-card__price"><b data-monthly="定制" data-yearly="定制">定制</b><span>/ 按需报价</span></div>
                      <button class="btn btn--gold" type="button" data-toast-title="联系方案顾问" data-toast-message="演示环境：这里会打开企业方案咨询表单。" data-toast-tone="gold">联系方案顾问</button>
                      <div class="price-card__divider"></div>
                      <ul class="price-card__features">
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>团队版全部功能</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>SSO 与审计日志</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>专属客户成功经理</li>
                        <li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>私有化部署与 SLA</li>
                      </ul>
                    </article>
                  </section>

                  <section class="mk-faq" aria-label="常见问题">
                    <h4>常见问题</h4>
                    <details class="accordion" open>
                      <summary>可以随时切换或取消套餐吗？<svg class="icon" aria-hidden="true"><use href="#i-chevron-down"></use></svg></summary>
                      <div class="accordion__body">可以。升级立即生效，降级或取消将在当前计费周期结束时生效，期间不影响已发布内容与历史数据。</div>
                    </details>
                    <details class="accordion">
                      <summary>年付方案如何计算优惠？<svg class="icon" aria-hidden="true"><use href="#i-chevron-down"></use></svg></summary>
                      <div class="accordion__body">年付按 10 个月的费用收取 12 个月服务，相当于立省 20%。切换为年付后，页面上方价格会立即更新为折后月均价格。</div>
                    </details>
                    <details class="accordion">
                      <summary>是否提供发票与对公转账？<svg class="icon" aria-hidden="true"><use href="#i-chevron-down"></use></svg></summary>
                      <div class="accordion__body">团队版与企业版均支持增值税专用发票与对公转账；企业版可签署正式服务合同并约定付款周期。</div>
                    </details>
                  </section>
                </div>
              </div>
            </div>
          </div>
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
