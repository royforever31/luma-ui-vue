<script setup lang="ts">
import { computed, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaColumnPicker from "../ui/LumaColumnPicker.vue";
import LumaPagination from "./LumaPagination.vue";
import { clickOutside } from "@/directives/clickOutside";

export interface DataColumn {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  width?: string;
  sortable?: boolean;
  hidden?: boolean;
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
  pageSizes?: number[];
  sortable?: boolean;
  stickyHeader?: boolean;
  loading?: boolean;
  expandable?: boolean;
  columnSettings?: boolean;
  batchActions?: boolean;
  searchValue?: string;
  showPageSize?: boolean;
  showHeader?: boolean;
  hiddenColumnKeys?: string[];
  compact?: boolean;
  icon?: string;
}>(), {
  title: "素材表现明细",
  subtitle: "",
  searchable: true,
  searchPlaceholder: "搜索素材或平台…",
  searchKeys: () => [],
  selectable: true,
  emptyText: "没有找到匹配的素材，试试其他关键词。",
  pageSize: 0,
  pageSizes: () => [5, 10, 20],
  sortable: false,
  stickyHeader: false,
  loading: false,
  expandable: false,
  columnSettings: false,
  batchActions: false,
  searchValue: "",
  showPageSize: false,
  showHeader: true,
  hiddenColumnKeys: () => [],
  compact: false,
  icon: "table"
});

const emit = defineEmits<{
  "selection-change": [ids: Array<string | number>];
  "row-click": [row: DataRow];
  "update:pageSize": [size: number];
  "sort-change": [payload: { key: string; order: "asc" | "desc" | null }];
  "update:hiddenColumnKeys": [keys: string[]];
}>();

const query = ref(props.searchValue);
watch(() => props.searchValue, (value) => { query.value = value; });
const selected = ref<Array<string | number>>([]);
const page = ref(1);
const localPageSize = ref(props.pageSize || (props.showPageSize ? props.pageSizes[0] : 0));
watch(() => props.pageSize, (value) => { localPageSize.value = value; });
const sortKey = ref("");
const sortOrder = ref<"asc" | "desc" | null>(null);
const expanded = ref<Array<string | number>>([]);
const visibleKeys = ref<string[]>(props.columns.map((column) => column.key));
watch(() => props.columns, (cols) => {
  const keys = cols.map((column) => column.key);
  visibleKeys.value = keys.filter((key) => visibleKeys.value.includes(key));
  if (!visibleKeys.value.length) visibleKeys.value = keys;
}, { deep: true });

const effectiveHiddenKeys = computed(() =>
  props.columns
    .filter((column) => !visibleKeys.value.includes(column.key) || props.hiddenColumnKeys.includes(column.key))
    .map((column) => column.key)
);
const visibleColumns = computed(() =>
  props.columns.filter((column) => !effectiveHiddenKeys.value.includes(column.key))
);
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return props.rows;
  return props.rows.filter((row) => {
    const keys = props.searchKeys.length ? props.searchKeys : Object.keys(row).filter((k) => k !== "id");
    return keys.some((key) => String(row[key] ?? "").toLowerCase().includes(q));
  });
});
function numeric(value: unknown): number | null {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[¥￥,%\s]/g, "").replace(/,/g, "");
  if (cleaned === "" || cleaned === "—") return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}
const sortedRows = computed(() => {
  if (!sortKey.value || !sortOrder.value) return filtered.value;
  const key = sortKey.value;
  const dir = sortOrder.value === "asc" ? 1 : -1;
  return [...filtered.value].sort((a, b) => {
    const av = a[key], bv = b[key];
    const an = numeric(av), bn = numeric(bv);
    if (an !== null && bn !== null) return (an - bn) * dir;
    return String(av ?? "").localeCompare(String(bv ?? ""), "zh-CN") * dir;
  });
});
const paged = computed(() => {
  if (!localPageSize.value) return sortedRows.value;
  const start = (page.value - 1) * localPageSize.value;
  return sortedRows.value.slice(start, start + localPageSize.value);
});
const totalPages = computed(() => localPageSize.value ? Math.max(1, Math.ceil(sortedRows.value.length / localPageSize.value)) : 1);
const allChecked = computed(() => paged.value.length > 0 && paged.value.every((row) => selected.value.includes(row.id)));
const partial = computed(() => {
  const count = paged.value.filter((row) => selected.value.includes(row.id)).length;
  return count > 0 && count < paged.value.length;
});

watch(query, () => { page.value = 1; });
watch(() => props.rows, () => { page.value = 1; }, { deep: true });
watch(selected, (value) => emit("selection-change", [...value]), { deep: true });
watch(localPageSize, (value) => { emit("update:pageSize", value); page.value = 1; });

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
function clearSelection() { selected.value = []; }
function toggleSort(column: DataColumn) {
  if (!(props.sortable || column.sortable)) return;
  if (sortKey.value !== column.key) { sortKey.value = column.key; sortOrder.value = "asc"; }
  else if (sortOrder.value === "asc") sortOrder.value = "desc";
  else { sortKey.value = ""; sortOrder.value = null; }
  emit("sort-change", { key: sortKey.value, order: sortOrder.value });
}
function sortIcon(column: DataColumn) {
  if (sortKey.value !== column.key || !sortOrder.value) return "sort";
  return sortOrder.value === "asc" ? "chevron-up" : "chevron-down";
}
function toggleExpand(row: DataRow) {
  expanded.value = expanded.value.includes(row.id) ? expanded.value.filter((id) => id !== row.id) : [...expanded.value, row.id];
}
function toggleColumn(key: string) {
  const currentlyHidden = effectiveHiddenKeys.value.includes(key);
  if (currentlyHidden) {
    const nextHidden = effectiveHiddenKeys.value.filter((item) => item !== key);
    visibleKeys.value = props.columns.filter((column) => !nextHidden.includes(column.key)).map((column) => column.key);
    emit("update:hiddenColumnKeys", nextHidden);
    return;
  }
  if (visibleColumns.value.length <= 1) return;
  const nextHidden = [...effectiveHiddenKeys.value, key];
  visibleKeys.value = props.columns.filter((column) => !nextHidden.includes(column.key)).map((column) => column.key);
  emit("update:hiddenColumnKeys", nextHidden);
}
function formatCell(value: unknown) { return value === null || value === undefined ? "" : String(value); }
</script>

<template>
  <div class="data-table luma-data-table" :class="{ 'luma-data-table--with-head': showHeader }">
    <div v-if="showHeader" class="table-demo-head luma-data-table__head">
      <div class="table-demo-head__title">
        <div class="card__title">
          <LumaIcon v-if="icon" :name="icon" />
          <b>{{ title }}</b>
        </div>
        <p v-if="subtitle" class="card__desc">{{ subtitle }}</p>
      </div>
      <div class="luma-data-table__tools">
        <slot name="head-actions" />
        <div v-if="searchable" class="table-demo-search search-box">
          <LumaIcon class="input__icon" name="search" />
          <input v-model="query" class="input" type="search" :placeholder="searchPlaceholder" aria-label="搜索表格">
        </div>
        <LumaColumnPicker
          v-if="columnSettings"
          :columns="columns"
          :hidden-keys="effectiveHiddenKeys"
          @toggle-column="toggleColumn"
        />
      </div>
    </div>
    <div v-if="batchActions && selected.length" class="luma-table__batch">
      <span>已选 <b>{{ selected.length }}</b> 项</span>
      <div class="luma-table__batch-actions">
        <slot name="batch-actions" :selected="selected" :clear="clearSelection" />
        <button class="btn btn--ghost btn--sm" type="button" @click="clearSelection">取消选择</button>
      </div>
    </div>
    <div class="table-wrap luma-table-wrap" :class="{ 'is-loading': loading }">
      <div v-if="loading" class="luma-table__loading"><span class="spinner"></span><span>正在加载数据…</span></div>
      <table class="table" :class="{ 'table--sticky': stickyHeader, 'table--compact': compact }">
        <thead>
          <tr>
            <th v-if="selectable" class="col-check">
              <label class="table-check">
                <input class="check__input" type="checkbox" :checked="allChecked" :indeterminate.prop="partial" aria-label="全选" @change="toggleAll">
                <span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"></path><path class="check__dash" d="M4.2 8h7.6"></path></svg></span>
              </label>
            </th>
            <th v-if="expandable" class="luma-table__expand-cell"></th>
            <th
              v-for="column in visibleColumns"
              :key="column.key"
              :class="[{ num: column.align === 'right' }, { 'is-sortable': sortable || column.sortable, 'is-sorted': sortKey === column.key && !!sortOrder }]"
              :style="column.width ? { width: column.width } : undefined"
              :aria-sort="sortKey === column.key && sortOrder ? (sortOrder === 'asc' ? 'ascending' : 'descending') : undefined"
              @click="toggleSort(column)"
            >
              <span class="luma-table__th">
                {{ column.label }}
                <LumaIcon v-if="sortable || column.sortable" class="luma-table__sort" :name="sortIcon(column)" />
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-for="row in paged" :key="row.id">
            <tr :class="{ 'is-expanded': expanded.includes(row.id) }" @click="emit('row-click', row)">
              <td v-if="selectable" class="col-check" @click.stop>
                <label class="table-check">
                  <input class="check__input" type="checkbox" :checked="selected.includes(row.id)" :aria-label="`选择 ${formatCell(row[visibleColumns[0]?.key])}`" @change="toggleRow(row, ($event.target as HTMLInputElement).checked)">
                  <span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"></path><path class="check__dash" d="M4.2 8h7.6"></path></svg></span>
                </label>
              </td>
              <td v-if="expandable" class="luma-table__expand-cell">
                <button class="icon-btn icon-btn--sm" type="button" :aria-label="expanded.includes(row.id) ? '收起行' : '展开行'" :aria-expanded="expanded.includes(row.id) ? 'true' : 'false'" @click.stop="toggleExpand(row)"><LumaIcon :name="expanded.includes(row.id) ? 'chevron-down' : 'chevron-right'" /></button>
              </td>
              <td
                v-for="(column, colIndex) in visibleColumns"
                :key="column.key"
                :class="{ num: column.align === 'right', 'is-primary': colIndex === 0 }"
                :data-key="column.key"
                :data-label="column.label"
              >
                <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]">{{ formatCell(row[column.key]) }}</slot>
              </td>
            </tr>
            <tr v-if="expandable && expanded.includes(row.id)" class="luma-table__expand-row">
              <td :colspan="visibleColumns.length + (selectable ? 1 : 0) + (expandable ? 1 : 0)">
                <slot name="expand" :row="row" />
              </td>
            </tr>
          </template>
          <tr v-if="!paged.length && !loading" class="table-empty">
            <td :colspan="visibleColumns.length + (selectable ? 1 : 0) + (expandable ? 1 : 0)">
              <div class="table-empty__inner"><LumaIcon name="search" /><span>{{ emptyText }}</span></div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="!compact" class="table-foot">
      <span v-if="selectable">已选 <b style="color:var(--ink-900)">{{ selected.length }}</b> 项</span>
      <span v-else>共 <b style="color:var(--ink-900)">{{ filtered.length }}</b> 条</span>
      <LumaPagination
        v-if="totalPages > 1 || showPageSize"
        v-model="page"
        :total="totalPages"
        :page-size="localPageSize || pageSizes[0]"
        :page-sizes="pageSizes"
        :show-size-changer="showPageSize"
        :total-items="filtered.length"
        show-total
        show-jumper
        aria-label="表格分页"
        @update:page-size="localPageSize = $event"
      />
    </div>
  </div>
</template>
