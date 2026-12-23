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
}>(), { placeholder: "请选择", searchable: true, clearable: true, ariaLabel: "多选" });
const emit = defineEmits<{ "update:modelValue": [value: string[]] }>();
const open = ref(false);
const keyword = ref("");
const root = ref<HTMLElement | null>(null);
const selectedOptions = computed(() => props.options.filter((item) => props.modelValue.includes(item.value)));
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
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) { event.stopPropagation(); close(); root.value?.querySelector<HTMLElement>(".select-trigger")?.focus(); }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown luma-multi-select" :class="{ 'is-open': open }">
    <button class="select-trigger" type="button" aria-haspopup="listbox" :aria-expanded="open ? 'true' : 'false'" :aria-label="ariaLabel" @click="toggle">
      <span class="select-label" :class="{ 'is-placeholder': !selectedOptions.length }">
        {{ selectedOptions.length ? selectedOptions.map((item) => item.label).join("、") : placeholder }}
      </span>
      <span class="luma-multi-select__actions">
        <span v-if="clearable && selectedOptions.length" class="luma-multi-select__clear" role="button" tabindex="0" aria-label="清空选择" @click.stop="clear"><LumaIcon name="x" /></span>
        <LumaIcon name="chevron-down" />
      </span>
    </button>
    <div v-show="open" class="menu luma-multi-select__menu" role="listbox" aria-multiselectable="true" :aria-label="ariaLabel">
      <div v-if="searchable" class="luma-multi-select__search">
        <LumaIcon name="search" />
        <input v-model="keyword" type="search" placeholder="搜索选项…" aria-label="搜索选项">
      </div>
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
        <span class="luma-multi-select__copy"><b>{{ option.label }}</b><small v-if="option.description">{{ option.description }}</small></span>
      </LumaCheckbox>
      <div v-if="!filtered.length" class="luma-multi-select__empty">没有匹配的选项</div>
    </div>
  </div>
</template>
