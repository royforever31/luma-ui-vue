<script setup lang="ts">
import { computed, ref } from "vue";
import LumaCheckbox from "../form/LumaCheckbox.vue";
import LumaIconButton from "./LumaIconButton.vue";
import { clickOutside as vClickOutside } from "@/directives/clickOutside";

export interface ColumnPickerColumn {
  key: string;
  label: string;
  locked?: boolean;
}

const props = withDefaults(defineProps<{
  columns: ColumnPickerColumn[];
  hiddenKeys?: string[];
  minVisible?: number;
  label?: string;
  triggerLabel?: string;
}>(), {
  hiddenKeys: () => [],
  minVisible: 1,
  label: "显示列",
  triggerLabel: "列设置"
});

const emit = defineEmits<{
  "toggle-column": [key: string];
  "update:hiddenKeys": [keys: string[]];
}>();

const open = ref(false);

const visibleCount = computed(
  () => props.columns.filter((column) => !props.hiddenKeys.includes(column.key)).length
);

function canToggle(column: ColumnPickerColumn): boolean {
  if (column.locked) return false;
  if (props.hiddenKeys.includes(column.key)) return true;
  return visibleCount.value > props.minVisible;
}

function toggleColumn(column: ColumnPickerColumn, checked: boolean) {
  if (!canToggle(column)) return;
  const nextHidden = checked
    ? props.hiddenKeys.filter((key) => key !== column.key)
    : [...props.hiddenKeys, column.key];
  emit("update:hiddenKeys", nextHidden);
  emit("toggle-column", column.key);
}

function close() {
  open.value = false;
}
</script>

<template>
  <div
    v-click-outside="close"
    class="dropdown dropdown--end luma-table-cols luma-column-picker"
    :class="{ 'is-open': open }"
    @keydown.esc.stop="close"
  >
    <LumaIconButton
      icon="sliders"
      :label="triggerLabel"
      :tooltip="triggerLabel"
      surface
      :aria-expanded="open ? 'true' : 'false'"
      @click="open = !open"
    />
    <div
      v-show="open"
      class="menu menu--sm luma-table-cols__menu luma-column-picker__menu"
      role="menu"
      :aria-label="label"
    >
      <div class="menu__label">{{ label }}</div>
      <LumaCheckbox
        v-for="column in columns"
        :key="column.key"
        class="luma-table-cols__item luma-column-picker__item"
        :disabled="!canToggle(column)"
        :label="column.label"
        :model-value="!hiddenKeys.includes(column.key)"
        @update:model-value="toggleColumn(column, $event)"
      />
    </div>
  </div>
</template>
