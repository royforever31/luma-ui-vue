<script setup lang="ts">
import { computed, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaPagination from "./LumaPagination.vue";

export interface DataColumn {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  width?: string;
}

export interface DataRow {
  id: string | number;
  [key: string]: unknown;
}

const props = withDefaults(defineProps<{
  title?: string;
  subtitle?: string;
  columns: DataColumn[];
  rows: DataRow[];
  searchable?: boolean;
  searchPlaceholder?: string;
  searchKeys?: string[];
  selectable?: boolean;
  emptyText?: string;
  pageSize?: number;
}>(), {
  title: "素材表现明细",
  subtitle: "",
  searchable: true,
  searchPlaceholder: "搜索素材或平台…",
  searchKeys: () => [],
  selectable: true,
  emptyText: "没有找到匹配的素材，试试其他关键词。",
  pageSize: 0
});

const emit = defineEmits<{ "selection-change": [ids: Array<string | number>]; "row-click": [row: DataRow] }>();
const query = ref("");
const selected = ref<Array<string | number>>([]);
const page = ref(1);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return props.rows;
  return props.rows.filter((row) => {
    const keys = props.searchKeys.length ? props.searchKeys : Object.keys(row).filter((k) => k !== "id");
    return keys.some((key) => String(row[key] ?? "").toLowerCase().includes(q));
  });
});
const paged = computed(() => {
  if (!props.pageSize) return filtered.value;
  const start = (page.value - 1) * props.pageSize;
  return filtered.value.slice(start, start + props.pageSize);
});
const totalPages = computed(() => props.pageSize ? Math.max(1, Math.ceil(filtered.value.length / props.pageSize)) : 1);
const allChecked = computed(() => paged.value.length > 0 && paged.value.every((row) => selected.value.includes(row.id)));
const partial = computed(() => {
  const count = paged.value.filter((row) => selected.value.includes(row.id)).length;
  return count > 0 && count < paged.value.length;
});

watch(query, () => { page.value = 1; });
watch(selected, (value) => emit("selection-change", [...value]), { deep: true });

function toggleAll(event: Event) {
  const checked = (event.target as HTMLInputElement).checked;
  const ids = paged.value.map((row) => row.id);
  if (checked) selected.value = Array.from(new Set([...selected.value, ...ids]));
  else selected.value = selected.value.filter((id) => !ids.includes(id));
}
function toggleRow(row: DataRow, checked: boolean) {
  if (checked) selected.value = Array.from(new Set([...selected.value, row.id]));
  else selected.value = selected.value.filter((id) => id !== row.id);
}
function formatCell(value: unknown) {
  if (value === null || value === undefined) return "";
  return String(value);
}
</script>

<template>
  <div class="data-table">
    <div class="table-demo-head">
      <div class="table-demo-head__title">
        <b>{{ title }}</b>
        <span>{{ subtitle || `共 ${filtered.length} 条示例数据 · 点击表头可全选` }}</span>
      </div>
      <div v-if="searchable" class="table-demo-search search-box">
        <LumaIcon class="input__icon" name="search" />
        <input v-model="query" class="input" type="search" :placeholder="searchPlaceholder" aria-label="搜索表格">
      </div>
    </div>
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th v-if="selectable" class="col-check">
              <label class="table-check">
                <input class="check__input" type="checkbox" :checked="allChecked" :indeterminate.prop="partial" aria-label="全选" @change="toggleAll">
                <span class="check__box" aria-hidden="true">
                  <svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true">
                    <path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"></path>
                    <path class="check__dash" d="M4.2 8h7.6"></path>
                  </svg>
                </span>
              </label>
            </th>
            <th v-for="column in columns" :key="column.key" :class="{ num: column.align === 'right' }" :style="column.width ? { width: column.width } : undefined">{{ column.label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in paged" :key="row.id" @click="emit('row-click', row)">
            <td v-if="selectable" class="col-check" @click.stop>
              <label class="table-check">
                <input class="check__input" type="checkbox" :checked="selected.includes(row.id)" :aria-label="`选择 ${formatCell(row[columns[0]?.key])}`" @change="toggleRow(row, ($event.target as HTMLInputElement).checked)">
                <span class="check__box" aria-hidden="true">
                  <svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true">
                    <path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"></path>
                    <path class="check__dash" d="M4.2 8h7.6"></path>
                  </svg>
                </span>
              </label>
            </td>
            <td v-for="column in columns" :key="column.key" :class="{ num: column.align === 'right' }">
              <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]">{{ formatCell(row[column.key]) }}</slot>
            </td>
          </tr>
          <tr v-if="!paged.length" class="table-empty">
            <td :colspan="columns.length + (selectable ? 1 : 0)">
              <div class="table-empty__inner">
                <LumaIcon name="search" />
                <span>{{ emptyText }}</span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="table-foot">
      <span>已选 <b style="color:var(--ink-900)">{{ selected.length }}</b> 项 · 显示 <b style="color:var(--ink-900)">{{ filtered.length }}</b> 条</span>
      <LumaPagination v-if="totalPages > 1" v-model="page" :total="totalPages" aria-label="表格分页" />
    </div>
  </div>
</template>
