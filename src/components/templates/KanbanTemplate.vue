<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import LumaIcon from "@/components/ui/LumaIcon.vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaBadge from "@/components/ui/LumaBadge.vue";
import LumaAvatar from "@/components/ui/LumaAvatar.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaModal from "@/components/overlay/LumaModal.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import LumaTextarea from "@/components/form/LumaTextarea.vue";
import LumaSearchInput from "@/components/form/LumaSearchInput.vue";
import { showToast } from "@/composables/toast";

interface KanbanCard { id: number; title: string; desc: string; tag: string; tone: string; priority: string; priorityTone: string; owner: string; ownerTone: string; avatar: string; due: string; column: string; }
const columns = [
  { key: "todo", title: "待处理", tone: "neutral", icon: "inbox" },
  { key: "doing", title: "进行中", tone: "blue", icon: "clock" },
  { key: "review", title: "待审核", tone: "gold", icon: "eye" },
  { key: "done", title: "已完成", tone: "green", icon: "check-circle" }
].map((column) => ({ ...column, icon: column.icon === "inbox" ? "box" : column.icon }));
const query = ref("");
const draggingId = ref<number | null>(null);
const dragOverColumn = ref("");
const modalOpen = ref(false);
const newCard = reactive({ title: "", desc: "", column: "todo", priority: "中", owner: "林夏" });
const ownerOptions = [
  { value: "林夏", label: "林夏", icon: "user" }, { value: "周予", label: "周予", icon: "user" }, { value: "苏禾", label: "苏禾", icon: "user" }
];
const priorityOptions = [
  { value: "高", label: "高优先级", icon: "alert-triangle" }, { value: "中", label: "中优先级", icon: "minus" }, { value: "低", label: "低优先级", icon: "arrow-down" }
];
const cards = ref<KanbanCard[]>([
  { id: 1, title: "夏日气泡水 · 主视觉拍摄", desc: "完成 3 套主视觉与 6 张细节图，用于 618 首轮投放。", tag: "素材制作", tone: "brand", priority: "高", priorityTone: "red", owner: "苏禾", ownerTone: "pink", avatar: "苏", due: "05-26", column: "todo" },
  { id: 2, title: "投放预算复核", desc: "核对 5 月各渠道消耗与预算剩余。", tag: "数据", tone: "blue", priority: "中", priorityTone: "gold", owner: "林夏", ownerTone: "brand", avatar: "林", due: "05-25", column: "todo" },
  { id: 3, title: "通勤包开箱 · 脚本打磨", desc: "前三秒钩子与产品露出节奏优化。", tag: "内容", tone: "pink", priority: "高", priorityTone: "red", owner: "周予", ownerTone: "blue", avatar: "周", due: "05-27", column: "todo" },
  { id: 4, title: "早八早餐 · 视频剪辑", desc: "完成 45s 主片与 15s 切片版本。", tag: "视频", tone: "gold", priority: "中", priorityTone: "gold", owner: "苏禾", ownerTone: "pink", avatar: "苏", due: "05-25", column: "doing" },
  { id: 5, title: "小红书达人名单确认", desc: "确认 12 位达人档期与报价。", tag: "渠道", tone: "brand", priority: "中", priorityTone: "gold", owner: "周予", ownerTone: "blue", avatar: "周", due: "05-28", column: "doing" },
  { id: 6, title: "夏日气泡水 · 15s 种草", desc: "剪辑完成，等待品牌方审核。", tag: "审核", tone: "green", priority: "高", priorityTone: "red", owner: "林夏", ownerTone: "brand", avatar: "林", due: "05-24", column: "review" },
  { id: 7, title: "朋友圈投放素材适配", desc: "完成 1:1 与 16:9 两套尺寸适配。", tag: "素材", tone: "blue", priority: "低", priorityTone: "green", owner: "苏禾", ownerTone: "pink", avatar: "苏", due: "05-25", column: "review" },
  { id: 8, title: "四月投放复盘报告", desc: "已归档至知识库并同步到周报。", tag: "复盘", tone: "green", priority: "中", priorityTone: "gold", owner: "林夏", ownerTone: "brand", avatar: "林", due: "05-20", column: "done" },
  { id: 9, title: "素材库标签体系整理", desc: "统一渠道、场景与人群三级标签。", tag: "运营", tone: "brand", priority: "低", priorityTone: "green", owner: "周予", ownerTone: "blue", avatar: "周", due: "05-19", column: "done" }
]);
const filteredCards = computed(() => {
  const q = query.value.trim().toLowerCase();
  return q ? cards.value.filter((card) => `${card.title} ${card.desc} ${card.owner} ${card.tag}`.toLowerCase().includes(q)) : cards.value;
});
const boardColumns = computed(() => columns.map((column) => ({ ...column, cards: filteredCards.value.filter((card) => card.column === column.key) })));
const totalCount = computed(() => cards.value.length);

function startDrag(id: number, event: DragEvent) { draggingId.value = id; event.dataTransfer?.setData("text/plain", String(id)); if (event.dataTransfer) event.dataTransfer.effectAllowed = "move"; }
function drop(column: string) {
  if (draggingId.value !== null) {
    const card = cards.value.find((item) => item.id === draggingId.value);
    if (card && card.column !== column) { card.column = column; showToast({ title: "卡片已移动", message: `「${card.title}」已移至「${columns.find((item) => item.key === column)?.title}」。`, tone: "brand" }); }
  }
  draggingId.value = null; dragOverColumn.value = "";
}
function openModal(column = "todo") { newCard.title = ""; newCard.desc = ""; newCard.column = column; newCard.priority = "中"; newCard.owner = "林夏"; modalOpen.value = true; }
function createCard() {
  if (!newCard.title.trim()) { showToast({ title: "请输入任务标题", message: "任务标题不能为空。", tone: "gold" }); return; }
  const ownerMap: Record<string, { tone: string; avatar: string }> = { 林夏: { tone: "brand", avatar: "林" }, 周予: { tone: "blue", avatar: "周" }, 苏禾: { tone: "pink", avatar: "苏" } };
  const priorityMap: Record<string, string> = { 高: "red", 中: "gold", 低: "green" };
  const owner = ownerMap[newCard.owner] || ownerMap["林夏"];
  cards.value.push({ id: Date.now(), title: newCard.title.trim(), desc: newCard.desc.trim() || "暂无补充说明。", tag: "新任务", tone: "brand", priority: newCard.priority, priorityTone: priorityMap[newCard.priority] || "gold", owner: newCard.owner, ownerTone: owner.tone, avatar: owner.avatar, due: "06-01", column: newCard.column });
  modalOpen.value = false;
  showToast({ title: "任务已创建", message: `已添加到「${columns.find((item) => item.key === newCard.column)?.title}」。`, tone: "green" });
}
function advanceCard(card: KanbanCard) {
  const order = columns.map((item) => item.key);
  const next = order[Math.min(order.length - 1, order.indexOf(card.column) + 1)];
  card.column = next;
  showToast({ title: "任务已推进", message: `「${card.title}」已移至「${columns.find((item) => item.key === next)?.title}」。`, tone: "green" });
}
</script>

<template>
  <div class="tpl-page">
    <header class="tpl-head">
      <div><span class="eyebrow">Kanban · 任务看板</span><h1>内容协作看板</h1><p>四列任务看板，支持拖拽卡片、搜索、推进状态与新建任务。</p></div>
      <div class="tpl-head__actions">
        <LumaSearchInput v-model="query" placeholder="搜索任务、负责人或标签…" />
        <LumaButton icon="plus" @click="openModal()">新建任务</LumaButton>
      </div>
    </header>

    <div class="tpl-kanban-meta">
      <LumaBadge tone="brand" dot>{{ totalCount }} 个任务</LumaBadge>
      <LumaBadge tone="green" dot>已完成 {{ cards.filter((card) => card.column === "done").length }}</LumaBadge>
      <span class="demo__note">拖拽卡片到其他列，或点击卡片右下角箭头推进状态。</span>
    </div>

    <div class="tpl-kanban">
      <section v-for="column in boardColumns" :key="column.key" class="tpl-kanban-col" :class="{ 'is-dragover': dragOverColumn === column.key }" @dragover.prevent="dragOverColumn = column.key" @dragleave="dragOverColumn = ''" @drop.prevent="drop(column.key)">
        <header class="tpl-kanban-col__head">
          <span class="tpl-kanban-col__title"><span class="icon-tile icon-tile--sm" :data-tone="column.tone"><LumaIcon :name="column.icon" /></span><b>{{ column.title }}</b><em>{{ column.cards.length }}</em></span>
          <LumaIconButton icon="plus" label="在此列新建任务" @click="openModal(column.key)" />
        </header>
        <div class="tpl-kanban-col__body">
          <article v-for="card in column.cards" :key="card.id" class="tpl-kanban-card" draggable="true" @dragstart="startDrag(card.id, $event)" @dragend="draggingId = null; dragOverColumn = ''">
            <div class="tpl-kanban-card__top"><LumaBadge :tone="card.tone" dot>{{ card.tag }}</LumaBadge><LumaBadge :tone="card.priorityTone">{{ card.priority }}</LumaBadge></div>
            <b class="tpl-kanban-card__title">{{ card.title }}</b>
            <p>{{ card.desc }}</p>
            <div class="tpl-kanban-card__foot">
              <span class="owner-cell"><LumaAvatar :name="card.avatar" :tone="card.ownerTone" size="sm" />{{ card.owner }}</span>
              <span class="tpl-kanban-card__due"><LumaIcon name="calendar" />{{ card.due }}</span>
              <button v-if="card.column !== 'done'" class="icon-btn icon-btn--sm" type="button" aria-label="推进到下一列" @click="advanceCard(card)"><LumaIcon name="arrow-right" /></button>
              <LumaIcon v-else name="check-circle" class="tpl-kanban-card__done" />
            </div>
          </article>
          <div v-if="!column.cards.length" class="tpl-kanban-empty"><LumaIcon name="box" /><span>暂无任务</span></div>
        </div>
        <button class="tpl-kanban-add" type="button" @click="openModal(column.key)"><LumaIcon name="plus" />添加任务</button>
      </section>
    </div>

    <LumaModal v-model:open="modalOpen" title="新建任务" description="填写任务信息并选择所在列，创建后可拖拽调整状态。" icon="kanban" size="sm">
      <div class="field"><label class="field__label" for="kanban-title"><span class="field__label-text">任务标题<span class="field__req">*</span></span></label><LumaInput id="kanban-title" v-model="newCard.title" placeholder="例如：夏日气泡水 · 详情页设计" clearable /></div>
      <div class="field" style="margin-top:12px"><span class="field__label">任务说明</span><LumaTextarea v-model="newCard.desc" placeholder="补充验收标准、截止时间或协作说明…" :rows="2" /></div>
      <div class="tpl-form-grid" style="margin-top:12px">
        <div class="field"><span class="field__label">所在列</span><LumaSelect v-model="newCard.column" :options="columns.map((item) => ({ value: item.key, label: item.title, icon: item.icon }))" aria-label="所在列" /></div>
        <div class="field"><span class="field__label">负责人</span><LumaSelect v-model="newCard.owner" :options="ownerOptions" aria-label="负责人" /></div>
      </div>
      <div class="field" style="margin-top:12px"><span class="field__label">优先级</span><LumaSelect v-model="newCard.priority" :options="priorityOptions" aria-label="优先级" /></div>
      <template #footer="{ close }"><LumaButton variant="ghost" @click="close">取消</LumaButton><LumaButton icon="check" @click="createCard">创建任务</LumaButton></template>
    </LumaModal>
  </div>
</template>
