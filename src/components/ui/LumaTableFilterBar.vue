<script setup lang="ts">
import LumaButton from "./LumaButton.vue";
import LumaColumnPicker from "./LumaColumnPicker.vue";
import LumaIconButton from "./LumaIconButton.vue";

export interface FilterColumn { key: string; label: string }
const props = withDefaults(defineProps<{
  columns?: FilterColumn[];
  hiddenKeys?: string[];
  loading?: boolean;
  queryLabel?: string;
  resetLabel?: string;
  showActions?: boolean;
}>(), {
  columns: () => [],
  hiddenKeys: () => [],
  loading: false,
  queryLabel: "查询",
  resetLabel: "重置",
  showActions: true
});
const emit = defineEmits<{
  query: [];
  reset: [];
  refresh: [];
  "toggle-column": [key: string];
}>();
function toggleColumn(key: string) { emit("toggle-column", key); }
</script>

<template>
  <div class="tpl-crud-filter luma-filter-bar">
    <div class="luma-filter-bar__row">
      <div class="luma-filter-bar__fields">
        <slot />
      </div>
      <span class="luma-filter-bar__spacer" aria-hidden="true"></span>
      <div v-if="showActions" class="tpl-filter-actions luma-filter-bar__actions">
        <slot name="actions">
          <LumaButton icon="filter" @click="emit('query')">{{ queryLabel }}</LumaButton>
          <LumaIconButton icon="rotate-cw" :label="resetLabel" :tooltip="resetLabel" :disabled="loading" surface @click="emit('reset')" />
          <span v-if="props.columns.length" class="tpl-filter-actions__divider" aria-hidden="true"></span>
          <LumaColumnPicker
            v-if="props.columns.length"
            :columns="props.columns"
            :hidden-keys="hiddenKeys"
            @toggle-column="toggleColumn"
          />
        </slot>
      </div>
    </div>
  </div>
</template>
