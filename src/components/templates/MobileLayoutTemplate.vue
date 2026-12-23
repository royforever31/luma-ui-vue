<script setup lang="ts">
import { computed, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaAvatar from "@/components/ui/LumaAvatar.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaMobileTabBar, { type MobileTabItem } from "@/components/layout/LumaMobileTabBar.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaSwitch from "@/components/form/LumaSwitch.vue";
import { showToast } from "@/composables/toast";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaCard from "@/components/ui/LumaCard.vue";

const tab = ref("home");
const query = ref("");
const filter = ref("all");
const filterSheet = ref(false);
const tabs: MobileTabItem[] = [
  { key: "home", label: "首页", icon: "home" },
  { key: "tasks", label: "任务", icon: "check-circle", badge: 3 },
  { key: "messages", label: "消息", icon: "message", badge: 2 },
  { key: "profile", label: "我的", icon: "user" }
];
const filterOptions = [
  { value: "all", label: "全部" }, { value: "doing", label: "进行中" }, { value: "done", label: "已完成" }
];
const quickActions = [
  { label: "新建计划", icon: "plus", tone: "brand" },
  { label: "上传素材", icon: "upload", tone: "blue" },
  { label: "数据报表", icon: "chart", tone: "green" },
  { label: "发布日历", icon: "calendar", tone: "gold" }
];
const tasks = ref([
  { id: 1, title: "确认夏日气泡水主视觉", desc: "等待品牌方反馈", status: "doing", tone: "brand", due: "今天 18:00", icon: "image" },
  { id: 2, title: "通勤包开箱脚本二审", desc: "周予 · 视频 45s", status: "doing", tone: "blue", due: "明天 12:00", icon: "play" },
  { id: 3, title: "四月投放复盘归档", desc: "已同步到知识库", status: "done", tone: "green", due: "05-20", icon: "check-circle" },
  { id: 4, title: "小红书达人名单确认", desc: "12 位达人档期待确认", status: "doing", tone: "pink", due: "05-28", icon: "users" }
]);
const messages = [
  { id: 1, title: "周予在素材中提到了你", desc: "「通勤包里有什么 · 开箱」的封面还需要确认", time: "18 分钟前", tone: "brand", icon: "message" },
  { id: 2, title: "投放计划已通过审核", desc: "「夏日气泡水 · 15s 种草」将于今日 09:30 开始投放", time: "2 分钟前", tone: "green", icon: "check-circle" },
  { id: 3, title: "预算消耗已达到 80%", desc: "按当前速度预计 4 小时后耗尽本周预算", time: "1 小时前", tone: "gold", icon: "alert-triangle" }
];
const filteredTasks = computed(() => {
  const q = query.value.trim().toLowerCase();
  return tasks.value.filter((task) => (filter.value === "all" || task.status === filter.value) && (!q || `${task.title} ${task.desc}`.toLowerCase().includes(q)));
});
function toggleTask(task: typeof tasks.value[number]) {
  task.status = task.status === "done" ? "doing" : "done";
  showToast({ title: task.status === "done" ? "任务已完成" : "已恢复进行中", message: task.title, tone: task.status === "done" ? "green" : "brand" });
}
function quickAction(label: string) { showToast({ title: label, message: "演示环境：移动端快捷操作。", tone: "brand" }); }
</script>

<template>
  <div class="tpl-mobile-stage">
    <div class="tpl-phone">
      <div class="tpl-phone__status"><span>9:41</span><span><LumaIcon name="activity" /> 5G <i></i></span></div>
      <header class="tpl-phone__head">
        <div class="brand"><span class="brand-mark brand-mark--sm" aria-hidden="true"><LumaIcon name="sparkles" /></span><span class="brand-word">Luma<small>移动端</small></span></div>
        <div class="tpl-phone__head-actions"><LumaIconButton icon="filter" label="筛选" surface @click="filterSheet = true" /><LumaAvatar name="林" tone="brand" size="sm" solid /></div>
      </header>

      <div class="tpl-phone__content">
        <template v-if="tab === 'home'">
          <section class="tpl-mobile-hero">
            <span class="tpl-mobile-hero__eyebrow"><LumaIcon name="sparkles" />今日经营摘要</span>
            <b>成交稳步回升，投产比高出均值 12%</b>
            <p>近 7 天净成交 ¥36,820，较上周 +12.4%。</p>
            <div class="tpl-mobile-hero__actions"><LumaButton variant="gold" icon="arrow-right" @click="quickAction('查看周报')">查看周报</LumaButton><LumaButton variant="ghost" @click="quickAction('调整指标')">调整指标</LumaButton></div>
          </section>
          <div class="tpl-mobile-stats">
            <div><b>¥36,820</b><span>近 7 天净成交</span><em>+12.4%</em></div>
            <div><b>4.08</b><span>投产 ROI</span><em>高于均值</em></div>
          </div>
          <div class="tpl-mobile-quick">
            <LumaButton v-for="action in quickActions" :key="action.label" variant="ghost" @click="quickAction(action.label)"><span class="icon-tile" :data-tone="action.tone"><LumaIcon :name="action.icon" /></span><span>{{ action.label }}</span></LumaButton>
          </div>
          <div class="tpl-mobile-section-head"><b>我的任务</b><LumaButton variant="link" @click="tab = 'tasks'">查看全部</LumaButton></div>
          <div class="tpl-mobile-list">
            <div v-for="task in tasks.slice(0, 2)" :key="task.id" class="tpl-mobile-task"><span class="icon-tile icon-tile--sm" :data-tone="task.tone"><LumaIcon :name="task.icon" /></span><div><b>{{ task.title }}</b><span>{{ task.desc }} · {{ task.due }}</span></div><LumaBadge :tone="task.tone" dot>{{ task.status === "done" ? "已完成" : "进行中" }}</LumaBadge></div>
          </div>
        </template>

        <template v-else-if="tab === 'tasks'">
          <div class="tpl-mobile-section-head"><b>任务 · {{ filteredTasks.length }}</b><LumaButton variant="link" icon="filter" @click="filterSheet = true">筛选</LumaButton></div>
          <LumaSearchInput v-model="query" placeholder="搜索任务…" />
          <div class="tpl-mobile-list" style="margin-top:10px">
            <div v-for="task in filteredTasks" :key="task.id" class="tpl-mobile-task" :class="{ 'is-done': task.status === 'done' }">
              <LumaIconButton class="tpl-mobile-task__check" :icon="task.status === 'done' ? 'check-circle' : 'clock'" :label="task.status === 'done' ? '标记为未完成' : '标记为已完成'" @click="toggleTask(task)" />
              <div><b>{{ task.title }}</b><span>{{ task.desc }} · {{ task.due }}</span></div>
              <LumaBadge :tone="task.tone" dot>{{ task.status === "done" ? "已完成" : "进行中" }}</LumaBadge>
            </div>
          </div>
        </template>

        <template v-else-if="tab === 'messages'">
          <div class="tpl-mobile-section-head"><b>消息</b><LumaBadge tone="red" dot>2 条未读</LumaBadge></div>
          <div class="tpl-mobile-list">
            <div v-for="message in messages" :key="message.id" class="tpl-mobile-task"><span class="icon-tile icon-tile--sm" :data-tone="message.tone"><LumaIcon :name="message.icon" /></span><div><b>{{ message.title }}</b><span>{{ message.desc }}</span></div><time>{{ message.time }}</time></div>
          </div>
        </template>

        <template v-else>
          <LumaCard variant="default" padding="none" class="tpl-mobile-profile">
            <LumaAvatar name="林" tone="brand" size="lg" solid />
            <div><b>林夏</b><span>投放策略负责人 · 灵犀工作室</span></div>
            <LumaButton variant="outline" icon="settings" @click="quickAction('账号设置')">账号设置</LumaButton>
          </LumaCard>
          <LumaCard variant="default" padding="none" class="tpl-mobile-settings">
            <div class="switch-row"><div><div class="switch-row__title">消息推送</div><div class="switch-row__desc">任务与审核结果实时通知</div></div><LumaSwitch :model-value="true" label="消息推送" /></div>
            <div class="switch-row"><div><div class="switch-row__title">深色模式</div><div class="switch-row__desc">跟随系统或手动切换</div></div><LumaSwitch :model-value="false" label="深色模式" /></div>
            <div class="switch-row"><div><div class="switch-row__title">仅 Wi-Fi 上传</div><div class="switch-row__desc">节省移动网络流量</div></div><LumaSwitch :model-value="true" label="仅 Wi-Fi 上传" /></div>
          </LumaCard>
          <LumaButton variant="outline" block icon="log-out" style="margin-top:12px" data-toast-title="已退出演示账号" data-toast-message="演示环境：结束当前移动端会话。" data-toast-tone="red">退出登录</LumaButton>
        </template>
      </div>

      <LumaMobileTabBar v-model="tab" :items="tabs" />
    </div>

    <aside class="tpl-mobile-notes">
      <LumaCard variant="default" padding="none">
        <div class="card__title"><LumaIcon name="smartphone" />移动端布局说明</div>
        <ul class="tpl-check-list">
          <li><LumaIcon name="check-circle" />390px 手机视口与安全区适配</li>
          <li><LumaIcon name="check-circle" />底部 TabBar 切换首页 / 任务 / 消息 / 我的</li>
          <li><LumaIcon name="check-circle" />顶部筛选按钮呼出底部抽屉</li>
          <li><LumaIcon name="check-circle" />任务可快速完成，搜索与筛选联动</li>
        </ul>
        <LumaButton variant="outline" icon="sliders" block @click="filterSheet = true">打开底部筛选抽屉</LumaButton>
      </LumaCard>
      <LumaCard variant="tone" tone="brand" padding="none">
        <div class="card__title"><LumaIcon name="lightbulb" />移动端设计要点</div>
        <p class="card__desc">移动端优先保证单手操作区、触控目标 ≥ 40px、列表信息不超过三层；复杂筛选放入底部抽屉，主要操作固定在底部。</p>
      </LumaCard>
    </aside>

    <LumaModal v-model:open="filterSheet" title="筛选任务" description="按状态与关键词筛选移动端任务列表。" icon="filter" size="sm">
      <div class="field"><span class="field__label">任务状态</span><LumaSegmented v-model="filter" :options="filterOptions" fill aria-label="任务状态" /></div>
      <div class="field" style="margin-top:12px"><span class="field__label">关键词</span><LumaSearchInput v-model="query" placeholder="搜索任务…" /></div>
      <template #footer="{ close }"><LumaButton variant="ghost" @click="filter = 'all'; query = ''; close">重置</LumaButton><LumaButton icon="check" @click="close(); tab = 'tasks'">应用筛选</LumaButton></template>
    </LumaModal>
  </div>
</template>
