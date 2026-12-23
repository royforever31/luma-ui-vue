<script setup lang="ts">
import { computed, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import LumaEmpty from "@/components/ui/LumaEmpty.vue";
import LumaTag from "@/components/ui/LumaTag.vue";
import LumaStatusDot from "@/components/ui/LumaStatusDot.vue";
import { showToast } from "@/composables/toast";
import LumaCard from "@/components/ui/LumaCard.vue";

interface NoticeItem { id: number; title: string; desc: string; time: string; type: "system" | "task" | "mention"; tone: string; icon: string; read: boolean; }
const filter = ref("all");
const query = ref("");
const selectedId = ref<number | null>(1);
const items = ref<NoticeItem[]>([
  { id: 1, title: "你的投放计划已通过审核", desc: "「夏日气泡水 · 15s 种草」已通过审核，将于今日 09:30 开始自动投放。", time: "2 分钟前", type: "task", tone: "green", icon: "check-circle", read: false },
  { id: 2, title: "周予在素材中提到了你", desc: "「通勤包里有什么 · 开箱」的封面还需要确认，麻烦看一下。", time: "18 分钟前", type: "mention", tone: "brand", icon: "message", read: false },
  { id: 3, title: "预算消耗已达到 80%", desc: "本周预算已使用 80%，按当前速度预计 4 小时后耗尽。", time: "1 小时前", type: "system", tone: "gold", icon: "alert-triangle", read: false },
  { id: 4, title: "数据同步完成", desc: "成交数据与素材表现已同步至最新，共更新 121 条记录。", time: "2 小时前", type: "system", tone: "blue", icon: "refresh", read: true },
  { id: 5, title: "评论回复提醒", desc: "苏禾回复了你在「早八人的早餐」下的评论。", time: "昨天 18:20", type: "mention", tone: "pink", icon: "message", read: true }
]);
const filterOptions = [
  { value: "all", label: "全部" },
  { value: "unread", label: "未读" },
  { value: "task", label: "任务" },
  { value: "system", label: "系统" },
  { value: "mention", label: "提及" }
];
const filtered = computed(() => items.value.filter((item) => {
  if (filter.value === "unread" && item.read) return false;
  if (["task", "system", "mention"].includes(filter.value) && item.type !== filter.value) return false;
  const q = query.value.trim().toLowerCase();
  return !q || `${item.title} ${item.desc}`.toLowerCase().includes(q);
}));
const selected = computed(() => items.value.find((item) => item.id === selectedId.value) || null);
const unreadCount = computed(() => items.value.filter((item) => !item.read).length);
const typeLabels: Record<string, string> = { system: "系统通知", task: "任务提醒", mention: "提到我的" };

function openItem(item: NoticeItem) {
  selectedId.value = item.id;
  item.read = true;
}
function markAllRead() {
  items.value.forEach((item) => { item.read = true; });
  showToast({ title: "全部已读", message: "所有通知已标记为已读。", tone: "green" });
}
function removeItem(id: number) {
  items.value = items.value.filter((item) => item.id !== id);
  if (selectedId.value === id) selectedId.value = items.value[0]?.id ?? null;
}
function typeLabel(type: string) { return typeLabels[type] || "通知"; }
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div>
        <span class="eyebrow">Inbox · 消息中心</span>
        <h1>通知中心</h1>
        <p>未读筛选、搜索、批量已读、通知详情与删除操作完整闭环的消息中心页面。</p>
      </div>
      <div class="tpl-head__actions">
        <LumaButton variant="outline" icon="check-circle" :disabled="!unreadCount" @click="markAllRead">全部已读</LumaButton>
      </div>
    </header>

    <div class="tpl-notice-stats">
      <div class="stat-mini" data-tone="brand"><span class="stat-mini__icon"><LumaIcon name="bell" /></span><div><b>{{ items.length }}</b><span>全部通知</span></div></div>
      <div class="stat-mini" data-tone="red"><span class="stat-mini__icon"><LumaIcon name="bell" /></span><div><b>{{ unreadCount }}</b><span>未读消息</span></div></div>
      <div class="stat-mini" data-tone="blue"><span class="stat-mini__icon"><LumaIcon name="message" /></span><div><b>{{ items.filter((item) => item.type === "mention").length }}</b><span>提到我的</span></div></div>
      <div class="stat-mini" data-tone="gold"><span class="stat-mini__icon"><LumaIcon name="clock" /></span><div><b>10 分钟</b><span>平均响应</span></div></div>
    </div>

    <section class="tpl-notice-layout">
      <LumaCard variant="default" padding="none" class="tpl-notice-list-card">
        <div class="tpl-notice-toolbar">
          <LumaSearchInput v-model="query" placeholder="搜索通知标题或内容…" />
          <LumaSegmented v-model="filter" :options="filterOptions" aria-label="通知筛选" />
        </div>
        <div class="tpl-notice-list">
          <LumaButton v-for="item in filtered" :key="item.id" variant="ghost" class="tpl-notice-item" :class="{ 'is-unread': !item.read, 'is-selected': selectedId === item.id }" @click="openItem(item)">
            <span class="tpl-notice-item__icon" :data-tone="item.tone"><LumaIcon :name="item.icon" /></span>
            <span class="tpl-notice-item__body">
              <span class="tpl-notice-item__top"><b>{{ item.title }}</b><time>{{ item.time }}</time></span>
              <span class="tpl-notice-item__desc">{{ item.desc }}</span>
              <span class="tpl-notice-item__meta"><LumaTag :tone="item.tone" class="luma-tag">{{ typeLabel(item.type) }}</LumaTag><LumaStatusDot :tone="item.read ? 'neutral' : 'brand'" :label="item.read ? '已读' : '未读'" /></span>
            </span>
            <span class="tpl-notice-item__close" role="button" tabindex="0" aria-label="删除通知" @click.stop="removeItem(item.id)"><LumaIcon name="x" /></span>
          </LumaButton>
          <LumaEmpty v-if="!filtered.length" icon="bell" title="没有匹配的通知" description="试试切换筛选条件或清空搜索关键词。" compact>
            <LumaButton variant="outline" @click="query = ''; filter = 'all'">重置筛选</LumaButton>
          </LumaEmpty>
        </div>
      </LumaCard>

      <LumaCard variant="default" padding="none" class="tpl-notice-detail">
        <template v-if="selected">
          <div class="tpl-notice-detail__head">
            <span class="icon-tile" :data-tone="selected.tone"><LumaIcon :name="selected.icon" /></span>
            <div><b>{{ selected.title }}</b><span>{{ selected.time }} · {{ typeLabel(selected.type) }}</span></div>
          </div>
          <p class="tpl-notice-detail__desc">{{ selected.desc }}</p>
          <div class="tpl-notice-detail__box">
            <div class="tpl-expand-item"><span>关联对象</span><b>夏日气泡水 · 15s 种草</b></div>
            <div class="tpl-expand-item"><span>当前状态</span><b><LumaBadge :tone="selected.tone" dot>{{ typeLabel(selected.type) }}</LumaBadge></b></div>
            <div class="tpl-expand-item"><span>通知编号</span><b>NT-2025-0524-{{ selected.id }}</b></div>
          </div>
          <div class="tpl-notice-detail__actions">
            <LumaButton variant="outline" icon="check" @click="selected.read = true; showToast({ title: '已标记已读', message: '通知状态已更新。', tone: 'green' })">标记已读</LumaButton>
            <LumaButton icon="arrow-right" data-toast-title="打开关联内容" data-toast-message="演示环境：将跳转到通知关联的对象。" data-toast-tone="brand">查看详情</LumaButton>
          </div>
          <div class="tpl-notice-detail__actions">
            <LumaButton variant="ghost" icon="trash" @click="removeItem(selected.id); showToast({ title: '通知已删除', message: '已从通知中心移除。', tone: 'neutral' })">删除通知</LumaButton>
          </div>
        </template>
        <LumaEmpty v-else icon="mail" title="选择一条通知查看详情" description="左侧列表会展示通知摘要，点击任意一条查看完整内容。" />
      </LumaCard>
    </section>
  </div>
</template>
