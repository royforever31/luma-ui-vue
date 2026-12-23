<script setup lang="ts">
import { computed, ref } from "vue";
import LumaIcon from "./LumaIcon.vue";
import LumaIconButton from "./LumaIconButton.vue";
import LumaButton from "./LumaButton.vue";

export interface KanbanColumn { key: string; title: string; tone?: string; icon?: string }
export type KanbanCardBase = Record<string, any> & { id: string | number; column: string };
const props = withDefaults(defineProps<{
  columns: KanbanColumn[];
  cards: KanbanCardBase[];
  ariaLabel?: string;
}>(), { ariaLabel: "任务看板" });
const emit = defineEmits<{
  move: [payload: { card: KanbanCardBase; column: string }];
  add: [column: string];
  advance: [card: KanbanCardBase];
}>();
const draggingId = ref<string | number | null>(null);
const dragOverColumn = ref("");
const boardColumns = computed(() => props.columns.map((column) => ({ ...column, cards: props.cards.filter((card) => card.column === column.key) })));
function startDrag(card: KanbanCardBase, event: DragEvent) {
  draggingId.value = card.id;
  event.dataTransfer?.setData("text/plain", String(card.id));
  if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
}
function drop(column: string) {
  if (draggingId.value !== null) {
    const card = props.cards.find((item) => item.id === draggingId.value);
    if (card && card.column !== column) emit("move", { card, column });
  }
  draggingId.value = null; dragOverColumn.value = "";
}
</script>

<template>
  <div class="tpl-kanban luma-kanban" role="list" :aria-label="ariaLabel">
    <section
      v-for="column in boardColumns"
      :key="column.key"
      class="tpl-kanban-col luma-kanban__col"
      :class="{ 'is-dragover': dragOverColumn === column.key }"
      role="listitem"
      @dragover.prevent="dragOverColumn = column.key"
      @dragleave="dragOverColumn = ''"
      @drop.prevent="drop(column.key)"
    >
      <header class="tpl-kanban-col__head">
        <span class="tpl-kanban-col__title">
          <span class="icon-tile icon-tile--sm" :data-tone="column.tone || 'neutral'"><LumaIcon :name="column.icon || 'layers'" /></span>
          <b>{{ column.title }}</b><em>{{ column.cards.length }}</em>
        </span>
        <slot name="column-action" :column="column">
          <LumaIconButton icon="plus" :label="`在${column.title}新建任务`" @click="emit('add', column.key)" />
        </slot>
      </header>
      <div class="tpl-kanban-col__body">
        <article
          v-for="card in column.cards"
          :key="card.id"
          class="tpl-kanban-card luma-kanban__card"
          draggable="true"
          @dragstart="startDrag(card, $event)"
          @dragend="draggingId = null; dragOverColumn = ''"
        >
          <slot name="card" :card="card" :column="column" />
        </article>
        <div v-if="!column.cards.length" class="tpl-kanban-empty"><LumaIcon name="box" /><span>暂无任务</span></div>
      </div>
      <slot name="add" :column="column">
        <LumaButton class="tpl-kanban-add" variant="ghost" icon="plus" block @click="emit('add', column.key)">添加任务</LumaButton>
      </slot>
    </section>
  </div>
</template>
