<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaCard from "@/components/ui/LumaCard.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import BrowserFrame from "@/components/layout/BrowserFrame.vue";
import AppearanceMenu from "@/components/layout/AppearanceMenu.vue";
import CrudTableTemplate from "@/components/templates/CrudTableTemplate.vue";
import WizardFormTemplate from "@/components/templates/WizardFormTemplate.vue";
import AnalyticsTemplate from "@/components/templates/AnalyticsTemplate.vue";
import ResultTemplate from "@/components/templates/ResultTemplate.vue";
import NotificationsTemplate from "@/components/templates/NotificationsTemplate.vue";
import CalendarTemplate from "@/components/templates/CalendarTemplate.vue";
import GalleryTemplate from "@/components/templates/GalleryTemplate.vue";
import ProfileTeamTemplate from "@/components/templates/ProfileTeamTemplate.vue";
import AuthAdvancedTemplate from "@/components/templates/AuthAdvancedTemplate.vue";
import HelpSearchTemplate from "@/components/templates/HelpSearchTemplate.vue";
import KanbanTemplate from "@/components/templates/KanbanTemplate.vue";
import MobileLayoutTemplate from "@/components/templates/MobileLayoutTemplate.vue";

const templates = [
  { key: "crud", title: "投放管理 CRUD 列表", desc: "筛选、排序、列设置、批量操作与分页", icon: "table", group: "P0 · 核心业务", keywords: "crud table filter batch list 列表 筛选 批量 表格", component: CrudTableTemplate },
  { key: "wizard", title: "多步表单向导", desc: "步骤条、分组校验、草稿保存与结果页", icon: "layers", group: "P0 · 核心业务", keywords: "wizard form steps 向导 表单 步骤", component: WizardFormTemplate },
  { key: "analytics", title: "数据分析报表", desc: "日期筛选、指标卡、趋势图、渠道构成与排行", icon: "chart", group: "P0 · 核心业务", keywords: "analytics report chart kpi 报表 分析 图表", component: AnalyticsTemplate },
  { key: "result", title: "结果与异常页", desc: "成功、失败、403、404、500 与维护中", icon: "alert-circle", group: "P0 · 核心业务", keywords: "result error 404 500 结果 异常 成功", component: ResultTemplate },
  { key: "notifications", title: "通知中心", desc: "未读筛选、搜索、批量已读与通知详情", icon: "bell", group: "P0 · 核心业务", keywords: "inbox notification message 通知 消息 收件箱", component: NotificationsTemplate },
  { key: "calendar", title: "发布日历与排期", desc: "月历视图、按日日程、新建日程弹窗", icon: "calendar", group: "P0 · 核心业务", keywords: "calendar schedule 日历 排期 日程", component: CalendarTemplate },
  { key: "gallery", title: "素材画廊", desc: "网格 / 列表切换、搜索筛选、预览与上传", icon: "image", group: "P0 · 核心业务", keywords: "gallery media image grid 画廊 素材 图片 网格", component: GalleryTemplate },
  { key: "profile", title: "个人中心与团队", desc: "个人资料、成员权限、安全与账单", icon: "user", group: "P0 · 核心业务", keywords: "profile team settings billing 个人 团队 设置 账单", component: ProfileTeamTemplate },
  { key: "auth", title: "登录、注册与验证码", desc: "登录 / 注册 / 找回密码 / OTP / SSO", icon: "lock", group: "P1 · 扩展场景", keywords: "auth login register otp forgot 登录 注册 验证码 找回密码", component: AuthAdvancedTemplate },
  { key: "help", title: "帮助中心与搜索", desc: "文档分类、搜索结果、FAQ 折叠面板", icon: "book-open", group: "P1 · 扩展场景", keywords: "help search faq docs 帮助 搜索 文档 常见问题", component: HelpSearchTemplate },
  { key: "kanban", title: "任务看板", desc: "四列拖拽看板、任务推进与新建任务", icon: "kanban", group: "P1 · 扩展场景", keywords: "kanban board drag 看板 任务 拖拽", component: KanbanTemplate },
  { key: "mobile", title: "移动端布局", desc: "手机视口、底部 TabBar 与底部抽屉", icon: "smartphone", group: "P1 · 扩展场景", keywords: "mobile phone tabbar 移动端 手机 底部导航", component: MobileLayoutTemplate }
];

const route = useRoute();
const initialKey = typeof route.query.template === "string" && templates.some((item) => item.key === route.query.template) ? route.query.template : "crud";
const activeKey = ref(initialKey);
watch(() => route.query.template, (value) => {
  if (typeof value === "string" && templates.some((item) => item.key === value)) activeKey.value = value;
});
const viewport = ref("desktop");
const density = ref("comfortable");
const keyword = ref("");
const active = computed(() => templates.find((item) => item.key === activeKey.value) || templates[0]);
const filteredGroups = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  const list = templates.filter((item) => !q || `${item.title} ${item.desc} ${item.keywords}`.toLowerCase().includes(q));
  return Array.from(new Set(list.map((item) => item.group))).map((group) => ({ group, items: list.filter((item) => item.group === group) }));
});
const viewportOptions = [
  { value: "desktop", label: "桌面", icon: "monitor" },
  { value: "tablet", label: "平板", icon: "table" },
  { value: "mobile", label: "手机", icon: "smartphone" }
];
const densityOptions = [
  { value: "comfortable", label: "舒适", icon: "list" },
  { value: "compact", label: "紧凑", icon: "table" }
];
const sizeLabel = computed(() => viewport.value === "desktop" ? "DESKTOP · 1440" : viewport.value === "tablet" ? "TABLET · 860" : "MOBILE · 390");
const frameUrl = computed(() => `luma.app / templates / ${active.value.key}`);
function selectTemplate(key: string) {
  activeKey.value = key;
  if (key === "mobile") viewport.value = "mobile";
  else if (viewport.value === "mobile") viewport.value = "desktop";
}
</script>

<template>
  <div>
    <main class="site" id="main">
      <div class="page">
        <section class="page-hero tpl-hero">
          <span class="eyebrow">Templates · 更多页面模板</span>
          <h1 class="display display--md">把常见业务场景，<br><span class="text-gradient">一次配齐。</span></h1>
          <p class="lead">12 套新增页面模板：CRUD 列表、多步表单、分析报表、结果异常、通知中心、发布日历、素材画廊、个人与团队、登录注册、帮助中心、任务看板与移动端布局。</p>
          <div class="hero-meta">
            <span class="meta-pill"><LumaIcon name="layout" /><b>12</b> 套新增模板</span>
            <span class="meta-pill"><LumaIcon name="monitor" /><b>3</b> 档视口预览</span>
            <span class="meta-pill"><LumaIcon name="sliders" /><b>2</b> 档密度切换</span>
            <span class="meta-pill"><LumaIcon name="maximize" /><b>全屏预览</b> 独立滚动</span>
          </div>
        </section>

        <div class="tpl-browser-layout">
          <LumaCard variant="default" padding="none" class="tpl-browser-side">
            <LumaSearchInput v-model="keyword" placeholder="搜索模板…" />
            <div v-for="group in filteredGroups" :key="group.group" class="tpl-browser-group">
              <div class="tpl-browser-group__label">{{ group.group }}</div>
              <LumaButton
                v-for="item in group.items"
                :key="item.key"
                variant="ghost"
                class="tpl-browser-item"
                :class="{ 'is-active': item.key === activeKey }"
                @click="selectTemplate(item.key)"
              >
                <span class="icon-tile icon-tile--sm" :data-tone="item.key === activeKey ? 'brand' : 'neutral'"><LumaIcon :name="item.icon" /></span>
                <span><b>{{ item.title }}</b><small>{{ item.desc }}</small></span>
              </LumaButton>
            </div>
            <p v-if="!filteredGroups.length" class="demo__note" style="padding:12px 4px">没有匹配的模板，试试其他关键词。</p>
          </LumaCard>

          <div class="tpl-browser-main">
            <LumaCard variant="default" padding="none" class="tpl-browser-toolbar">
              <div class="tpl-browser-toolbar__title">
                <span class="icon-tile" data-tone="brand"><LumaIcon :name="active.icon" /></span>
                <div><b>{{ active.title }}</b><span>{{ active.desc }}</span></div>
              </div>
              <div class="tpl-browser-toolbar__controls">
                <LumaSegmented v-model="viewport" :options="viewportOptions" aria-label="预览视口" />
                <LumaSegmented v-model="density" :options="densityOptions" aria-label="预览密度" />
                <AppearanceMenu />
              </div>
            </LumaCard>

            <BrowserFrame :url="frameUrl" :size-label="sizeLabel" :aria-label="`${active.title} 预览`">
              <div class="tpl-viewport" :class="[`is-${viewport}`, { 'is-compact': density === 'compact' }, `template-${active.key}`]">
                <component :is="active.component" />
              </div>
            </BrowserFrame>

            <div class="tpl-browser-foot">
              <span><LumaIcon name="info" />当前模板：{{ active.title }} · 所有交互均为 Vue 组件实时演示</span>
              <div class="demo__row demo__row--gap-sm">
                <RouterLink class="btn btn--outline btn--sm" to="/layouts"><LumaIcon name="layout" />返回 4 套基础布局</RouterLink>
                <RouterLink class="btn btn--ghost btn--sm" to="/components"><LumaIcon name="layers" />查看组件库</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          <span class="brand-mark brand-mark--sm" aria-hidden="true"><LumaIcon name="sparkles" /></span>
          <span>Luma Design System · 柔光渐层</span>
        </div>
        <nav class="site-footer__links" aria-label="页脚导航">
          <RouterLink to="/">总览</RouterLink><RouterLink to="/foundations">设计基础</RouterLink><RouterLink to="/components">组件库</RouterLink><RouterLink to="/layouts">页面布局</RouterLink>
        </nav>
        <span>© 2026 Luma · Vue 3 + Vite + TypeScript 构建</span>
      </div>
    </footer>
  </div>
</template>
