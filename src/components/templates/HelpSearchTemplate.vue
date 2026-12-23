<script setup lang="ts">
import { computed, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import LumaCollapse, { type CollapseItem } from "@/components/ui/LumaCollapse.vue";
import LumaEmpty from "@/components/ui/LumaEmpty.vue";
import LumaTag from "@/components/ui/LumaTag.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import { showToast } from "@/composables/toast";
import LumaCard from "@/components/ui/LumaCard.vue";

interface Article { id: number; title: string; desc: string; category: string; tone: string; icon: string; views: string; }
const query = ref("");
const category = ref("all");
const categories = [
  { key: "all", label: "全部文档", icon: "layers", count: 8 },
  { key: "start", label: "快速上手", icon: "rocket", count: 3 },
  { key: "component", label: "组件使用", icon: "box", count: 3 },
  { key: "account", label: "账号与团队", icon: "users", count: 2 },
  { key: "billing", label: "计费与套餐", icon: "card", count: 2 }
];
const articles: Article[] = [
  { id: 1, title: "5 分钟快速开始：创建第一个投放计划", desc: "从新建计划、选择素材到设置预算与排期，完整走通首次投放流程。", category: "start", tone: "brand", icon: "rocket", views: "2.4k" },
  { id: 2, title: "邀请团队成员并设置角色权限", desc: "了解管理员、编辑者与只读成员的区别，以及如何批量邀请成员。", category: "account", tone: "blue", icon: "users", views: "1.8k" },
  { id: 3, title: "组件库主题与主色方案切换指南", desc: "介绍 6 套主色方案、浅色 / 深色主题与 URL 参数同步机制。", category: "component", tone: "pink", icon: "palette", views: "1.2k" },
  { id: 4, title: "日期范围与时间范围组件用法", desc: "如何配置快捷预设、区间高亮、禁用日期与时长校验。", category: "component", tone: "gold", icon: "calendar", views: "986" },
  { id: 5, title: "升级、降级与取消套餐说明", desc: "升级立即生效，降级或取消在当前计费周期结束时生效。", category: "billing", tone: "green", icon: "card", views: "864" },
  { id: 6, title: "如何导出素材报表与投放周报", desc: "支持按筛选条件导出 CSV / Excel 与 PDF 周报。", category: "start", tone: "blue", icon: "download", views: "742" },
  { id: 7, title: "数据表格的搜索、排序与列设置", desc: "介绍表格的高级形态：排序、列显示、批量操作与展开行。", category: "component", tone: "brand", icon: "table", views: "625" },
  { id: 8, title: "企业 SSO 与两步验证配置", desc: "接入企业身份提供商，开启两步验证保障账号安全。", category: "account", tone: "gold", icon: "shield", views: "530" }
];
const faq: CollapseItem[] = [
  { key: "f1", title: "如何切换回旧版工作台？", icon: "refresh", content: "目前新工作台已默认启用，旧版入口将在 30 天后下线。如需导出历史数据，请前往「设置 → 数据与导出」。" },
  { key: "f2", title: "为什么上传的图片没有显示？", icon: "image", content: "请确认图片大小不超过 5 MB，格式为 PNG / JPG / WebP；若仍在处理中，刷新页面或等待数秒即可。" },
  { key: "f3", title: "团队版最多可以添加多少成员？", icon: "users", content: "团队版支持最多 10 位成员，企业版支持不限成员数与私有化部署，可在计费页面联系方案顾问。" },
  { key: "f4", title: "数据多久同步一次？", icon: "refresh", content: "成交数据每 30 分钟同步一次，素材状态变更实时同步；遇到例行维护时会提前在通知中心公告。" }
];
const activeFaq = ref<string[]>(["f1"]);
const filtered = computed(() => articles.filter((article) => {
  if (category.value !== "all" && article.category !== category.value) return false;
  const q = query.value.trim().toLowerCase();
  return !q || `${article.title} ${article.desc}`.toLowerCase().includes(q);
}));
function resetSearch() { query.value = ""; category.value = "all"; }
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div><span class="eyebrow">Help Center · 帮助中心</span><h1>需要什么帮助？</h1><p>搜索文档、按分类浏览或查看常见问题；覆盖快速上手、组件使用、账号团队与计费。</p></div>
    </header>

    <section class="tpl-help-hero">
      <div class="tpl-help-search">
        <LumaSearchInput v-model="query" placeholder="搜索文档、功能或问题，例如「上传」「计费」「主色」…" shortcut="" />
        <div class="tpl-help-hot"><span>热门搜索：</span><LumaTag v-for="tag in ['上传', '主色', '计费', 'SSO', '表格']" :key="tag" class="luma-tag" role="button" tabindex="0" @click="query = tag; category = 'all'">{{ tag }}</LumaTag></div>
      </div>
    </section>

    <div class="tpl-help-layout">
      <aside class="tpl-help-side">
        <LumaCard variant="default" padding="none" class="tpl-help-cats">
          <div class="card__title"><LumaIcon name="book-open" />文档分类</div>
          <LumaButton v-for="item in categories" :key="item.key" variant="ghost" class="tpl-help-cat" :class="{ 'is-active': category === item.key }" @click="category = item.key">
            <LumaIcon :name="item.icon" /><span>{{ item.label }}</span><em>{{ item.count }}</em>
          </LumaButton>
        </LumaCard>
        <LumaCard variant="tone" tone="brand" padding="none">
          <div class="card__title"><LumaIcon name="message" />需要人工帮助？</div>
          <p class="card__desc" style="margin-top:6px">方案顾问会在 10 分钟内响应，团队版支持工作日全天在线支持。</p>
          <LumaButton variant="outline" icon="send" style="margin-top:12px" data-toast-title="已发起咨询" data-toast-message="演示环境：方案顾问会尽快联系你。" data-toast-tone="brand">联系方案顾问</LumaButton>
        </LumaCard>
      </aside>

      <div class="tpl-help-main">
        <LumaCard variant="default" padding="none">
          <div class="card__head"><div><div class="card__title"><LumaIcon name="file" />{{ query ? `“${query}” 的搜索结果` : "推荐文档" }}</div><p class="card__desc">共 {{ filtered.length }} 篇文档</p></div><LumaButton v-if="query || category !== 'all'" variant="ghost" icon="refresh" @click="resetSearch">重置筛选</LumaButton></div>
          <div v-if="filtered.length" class="tpl-help-articles">
            <LumaButton v-for="article in filtered" :key="article.id" variant="ghost" class="tpl-help-article" @click="showToast({ title: '已打开文档', message: article.title, tone: 'brand' })">
              <span class="icon-tile" :data-tone="article.tone"><LumaIcon :name="article.icon" /></span>
              <span class="tpl-help-article__body"><span class="tpl-help-article__top"><b>{{ article.title }}</b><em>{{ article.views }} 阅读</em></span><span>{{ article.desc }}</span><LumaTag :tone="article.tone">{{ categories.find((item) => item.key === article.category)?.label }}</LumaTag></span>
              <LumaIcon name="chevron-right" />
            </LumaButton>
          </div>
          <LumaEmpty v-else icon="search" title="没有找到相关文档" description="换个关键词试试，或联系方案顾问获取帮助。"><LumaButton variant="outline" @click="resetSearch">清空搜索条件</LumaButton></LumaEmpty>
        </LumaCard>

        <LumaCard variant="default" padding="none">
          <div class="card__head"><div><div class="card__title"><LumaIcon name="help-circle" />常见问题</div><p class="card__desc">点击展开查看详细说明</p></div><LumaBadge tone="green" dot>实时更新</LumaBadge></div>
          <LumaCollapse v-model="activeFaq" :items="faq" bordered />
        </LumaCard>
      </div>
    </div>
  </div>
</template>
