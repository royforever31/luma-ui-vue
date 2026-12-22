<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

export interface SelectOption {
  value: string;
  label: string;
  icon?: string;
  description?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<{
  modelValue: string;
  options: SelectOption[];
  ariaLabel?: string;
  placeholder?: string;
  end?: boolean;
  leadingIcon?: string;
  clearable?: boolean;
  searchable?: boolean;
  emptyText?: string;
}>(), { ariaLabel: "请选择", placeholder: "请选择", end: false, clearable: false, searchable: false, emptyText: "没有匹配的选项" });

const emit = defineEmits<{ "update:modelValue": [value: string]; search: [value: string]; clear: [] }>();
const open = ref(false);
const keyword = ref("");
const root = ref<HTMLElement | null>(null);
const selected = computed(() => props.options.find((item) => item.value === props.modelValue));
const filtered = computed(() => {
  if (!props.searchable) return props.options;
  const q = keyword.value.trim().toLowerCase();
  if (!q) return props.options;
  return props.options.filter((item) => `${item.label} ${item.description || ""}`.toLowerCase().includes(q));
});

function toggle() { open.value = !open.value; if (open.value) keyword.value = ""; else emit("search", ""); }
function choose(option: SelectOption) {
  if (option.disabled) return;
  emit("update:modelValue", option.value);
  open.value = false;
}
function close() { open.value = false; }
function clear() { emit("update:modelValue", ""); emit("clear"); keyword.value = ""; emit("search", ""); }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    open.value = false;
    root.value?.querySelector<HTMLElement>(".select-trigger")?.focus();
  }
}
function onSearchInput(event: Event) {
  keyword.value = (event.target as HTMLInputElement).value;
  emit("search", keyword.value);
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown" :class="{ 'is-open': open, 'dropdown--end': end, 'luma-select--clearable': clearable && modelValue }" style="display:block">
    <button class="select-trigger" type="button" aria-haspopup="listbox" :aria-expanded="open ? 'true' : 'false'" :aria-label="ariaLabel" @click="toggle">
      <span class="select-trigger__lead" v-if="leadingIcon"><LumaIcon :name="leadingIcon" /></span>
      <span class="select-label" :class="{ 'is-placeholder': !selected }">{{ selected?.label ?? placeholder }}</span>
      <span class="luma-select__actions">
        <span v-if="clearable && modelValue" class="luma-select__clear" role="button" tabindex="0" aria-label="清除选择" @click.stop="clear"><LumaIcon name="x" /></span>
        <LumaIcon name="chevron-down" />
      </span>
    </button>
    <div v-show="open" class="menu" :class="{ 'luma-select__menu': searchable }" role="listbox" style="width:100%" :aria-label="ariaLabel">
      <div v-if="searchable" class="luma-select__search">
        <LumaIcon name="search" />
        <input type="search" :value="keyword" placeholder="搜索选项…" aria-label="搜索选项" @input="onSearchInput">
      </div>
      <button
        v-for="option in filtered"
        :key="option.value"
        class="menu__item"
        :class="{ 'is-selected': option.value === modelValue, 'is-disabled': option.disabled }"
        type="button"
        role="option"
        :disabled="option.disabled"
        :aria-selected="option.value === modelValue ? 'true' : 'false'"
        @click="choose(option)"
      >
        <LumaIcon v-if="option.icon" :name="option.icon" />
        <span class="luma-select__option-text"><b>{{ option.label }}</b><small v-if="option.description">{{ option.description }}</small></span>
        <LumaIcon class="menu__check" name="check" />
      </button>
      <div v-if="!filtered.length" class="luma-select__empty">{{ emptyText }}</div>
    </div>
  </div>
</template>
