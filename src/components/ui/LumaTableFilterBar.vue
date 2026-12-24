<script setup lang="ts">
import { ref } from "vue";
import LumaButton from "./LumaButton.vue";
import LumaIconButton from "./LumaIconButton.vue";
import LumaIcon from "./LumaIcon.vue";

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
const colMenuOpen = ref(false);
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
          <LumaButton variant="ghost" @click="emit('reset')">{{ resetLabel }}</LumaButton>
          <span class="tpl-filter-actions__divider" aria-hidden="true"></span>
          <div v-if="props.columns.length" class="dropdown dropdown--end luma-table-cols" :class="{ 'is-open': colMenuOpen }">
            <LumaIconButton icon="sliders" label="列设置" tooltip="列设置" surface :aria-expanded="colMenuOpen ? 'true' : 'false'" @click="colMenuOpen = !colMenuOpen" />
            <div v-show="colMenuOpen" class="menu menu--sm luma-table-cols__menu" role="menu" @mouseleave="colMenuOpen = false">
              <div class="menu__label">显示列</div>
              <button v-for="column in columns" :key="column.key" class="luma-filter-bar__col-item" type="button" role="menuitemcheckbox" :aria-checked="!hiddenKeys.includes(column.key)" @click="toggleColumn(column.key)">
                <LumaIcon :name="hiddenKeys.includes(column.key) ? 'square' : 'check-square'" />{{ column.label }}
              </button>
            </div>
          </div>
          <LumaIconButton icon="refresh" label="刷新数据" tooltip="刷新数据" surface :disabled="loading" @click="emit('refresh')" />
        </slot>
      </div>
    </div>
  </div>
</template>
