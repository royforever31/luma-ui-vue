<script setup lang="ts">
import { ref } from "vue";
import LumaCard from "./LumaCard.vue";
import LumaSearchInput from "../form/LumaSearchInput.vue";
import LumaTableFilterBar, { type FilterColumn } from "./LumaTableFilterBar.vue";

const props = withDefaults(defineProps<{
  title: string;
  icon?: string;
  searchPlaceholder?: string;
  showSearch?: boolean;
  showToolbar?: boolean;
  columns?: FilterColumn[];
  loading?: boolean;
  queryLabel?: string;
  resetLabel?: string;
  showActions?: boolean;
}>(), {
  icon: "table",
  searchPlaceholder: "搜索…",
  showSearch: true,
  showToolbar: true,
  columns: () => [],
  loading: false,
  queryLabel: "查询",
  resetLabel: "重置",
  showActions: true
});

const emit = defineEmits<{
  query: [];
  reset: [];
  refresh: [];
  "toggle-column": [hiddenKeys: string[]];
}>();

const search = ref("");
const hiddenKeys = ref<string[]>([]);

function reset() {
  search.value = "";
  emit("reset");
}

function toggleColumn(key: string) {
  const nextHidden = hiddenKeys.value.includes(key)
    ? hiddenKeys.value.filter((item) => item !== key)
    : [...hiddenKeys.value, key];
  if (props.columns.length && props.columns.every((column) => nextHidden.includes(column.key))) return;
  hiddenKeys.value = nextHidden;
  emit("toggle-column", [...hiddenKeys.value]);
}
</script>

<template>
  <LumaCard
    class="tpl-crud-card luma-table-card"
    :class="{ 'luma-table-card--solo': !showToolbar }"
    padding="none"
    variant="default"
    :icon="icon"
    :title="title"
  >
    <template #extra>
      <div v-if="$slots.extra" class="luma-table-card__extra"><slot name="extra" /></div>
    </template>
    <LumaTableFilterBar
      v-if="showToolbar"
      :columns="columns"
      :hidden-keys="hiddenKeys"
      :loading="loading"
      :query-label="queryLabel"
      :reset-label="resetLabel"
      :show-actions="showActions"
      @query="emit('query')"
      @reset="reset"
      @refresh="emit('refresh')"
      @toggle-column="toggleColumn"
    >
      <div v-if="showSearch" class="field luma-filter-bar__field luma-filter-bar__field--search">
        <LumaSearchInput v-model="search" :placeholder="searchPlaceholder" aria-label="搜索表格" />
      </div>
      <slot name="filters" />
    </LumaTableFilterBar>
    <slot :hidden-keys="hiddenKeys" :search="search" />
  </LumaCard>
</template>
