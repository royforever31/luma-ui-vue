<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaCheckbox from "./LumaCheckbox.vue";
import { clickOutside } from "@/directives/clickOutside";

export interface MultiOption { value: string; label: string; description?: string; disabled?: boolean; }
const props = withDefaults(defineProps<{
  modelValue: string[];
  options: MultiOption[];
  placeholder?: string;
  searchable?: boolean;
  clearable?: boolean;
  ariaLabel?: string;
  selectedUnit?: string;
  maxSummary?: number;
  bulkActions?: boolean;
}>(), {
  placeholder: "请选择",
  searchable: true,
  clearable: true,
  ariaLabel: "多选",
  selectedUnit: "项",
  maxSummary: 2,
  bulkActions: true
});
const emit = defineEmits<{ "update:modelValue": [value: string[]] }>();
const open = ref(false);
const keyword = ref("");
const root = ref<HTMLElement | null>(null);
const selectedOptions = computed(() => props.options.filter((item) => props.modelValue.includes(item.value)));
const summaryLimit = computed(() => Math.max(1, props.maxSummary));
const selectedSummary = computed(() => {
  const selected = selectedOptions.value;
  if (!selected.length) return "";
  if (selected.length === 1) return selected[0].label;
  const preview = selected.slice(0, summaryLimit.value).map((item) => item.label).join("、");
  return `已选 ${selected.length} ${props.selectedUnit} · ${preview}${selected.length > summaryLimit.value ? " 等" : ""}`;
});
const selectedTitle = computed(() => selectedOptions.value.map((item) => item.label).join("、"));
const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  return q ? props.options.filter((item) => `${item.label} ${item.description || ""}`.toLowerCase().includes(q)) : props.options;
});
function toggle() { open.value = !open.value; }
function close() { open.value = false; keyword.value = ""; }
function toggleOption(value: string) {
  const option = props.options.find((item) => item.value === value);
  if (option?.disabled) return;
  emit("update:modelValue", props.modelValue.includes(value) ? props.modelValue.filter((item) => item !== value) : [...props.modelValue, value]);
}
function clear() { emit("update:modelValue", []); }
function selectFiltered() {
  const next = [...props.modelValue];
  for (const option of filtered.value) {
    if (option.disabled || next.includes(option.value)) continue;
    next.push(option.value);
  }
  if (next.length !== props.modelValue.length) emit("update:modelValue", next);
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) { event.stopPropagation(); close(); root.value?.querySelector<HTMLElement>(".select-trigger")?.focus(); }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown luma-multi-select" :class="{ 'is-open': open }">
    <button class="select-trigger" type="button" aria-haspopup="listbox" :aria-expanded="open ? 'true' : 'false'" :aria-label="ariaLabel" :title="selectedTitle || undefined" @click="toggle">
      <span class="select-label" :class="{ 'is-placeholder': !selectedOptions.length }">
        {{ selectedSummary || placeholder }}
      </span>
      <span class="luma-multi-select__actions">
        <span v-if="clearable && selectedOptions.length" class="luma-multi-select__clear" role="button" tabindex="0" aria-label="清空选择" @click.stop="clear"><LumaIcon name="x" /></span>
        <LumaIcon name="chevron-down" />
      </span>
    </button>
    <div v-show="open" class="menu luma-multi-select__menu" :aria-label="ariaLabel">
      <div v-if="searchable" class="luma-multi-select__search">
        <LumaIcon name="search" />
        <input v-model="keyword" type="search" placeholder="搜索选项…" aria-label="搜索选项">
      </div>
      <div class="luma-multi-select__list" role="listbox" aria-multiselectable="true" :aria-label="ariaLabel">
        <LumaCheckbox
          v-for="option in filtered"
          :key="option.value"
          class="menu__item luma-multi-select__option"
          :class="{ 'is-selected': modelValue.includes(option.value), 'is-disabled': option.disabled }"
          :model-value="modelValue.includes(option.value)"
          :disabled="option.disabled"
          role="option"
          :aria-selected="modelValue.includes(option.value) ? 'true' : 'false'"
          @update:model-value="toggleOption(option.value)"
        >
          <span class="luma-multi-select__copy" :title="`${option.label}${option.description ? `\n${option.description}` : ''}`">
            <b>{{ option.label }}</b>
            <small v-if="option.description">{{ option.description }}</small>
          </span>
        </LumaCheckbox>
        <div v-if="!filtered.length" class="luma-multi-select__empty">没有匹配的选项</div>
      </div>
      <div v-if="bulkActions" class="luma-multi-select__foot">
        <span class="luma-multi-select__count">已选 <b>{{ selectedOptions.length }}</b> {{ selectedUnit }}</span>
        <span class="luma-multi-select__foot-spacer"></span>
        <button class="luma-multi-select__foot-btn" type="button" :disabled="!filtered.length" @click="selectFiltered">全选当前结果</button>
        <button class="luma-multi-select__foot-btn" type="button" :disabled="!selectedOptions.length" @click="clear">清空</button>
      </div>
    </div>
  </div>
</template>
