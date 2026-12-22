<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

export interface CascaderOption { value: string; label: string; children?: CascaderOption[]; }
const props = withDefaults(defineProps<{
  modelValue: string[];
  options: CascaderOption[];
  placeholder?: string;
  ariaLabel?: string;
}>(), { placeholder: "请选择", ariaLabel: "级联选择" });
const emit = defineEmits<{ "update:modelValue": [value: string[]]; change: [labels: string[]] }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const hoverPath = ref<CascaderOption[]>([]);
const activePath = computed<CascaderOption[]>(() => {
  if (hoverPath.value.length) return hoverPath.value;
  const path: CascaderOption[] = [];
  let list: CascaderOption[] | undefined = props.options;
  for (const value of props.modelValue) {
    const found: CascaderOption | undefined = list?.find((item) => item.value === value);
    if (!found) break;
    path.push(found);
    list = found.children;
  }
  return path;
});
const columns = computed(() => {
  const cols: CascaderOption[][] = [props.options];
  activePath.value.forEach((item) => { if (item.children?.length) cols.push(item.children); });
  return cols;
});
const display = computed(() => hoverPath.value.length ? hoverPath.value.map((item) => item.label).join(" / ") : props.modelValue.map((value) => {
  let list: CascaderOption[] | undefined = props.options;
  for (const part of props.modelValue) { const found: CascaderOption | undefined = list?.find((item) => item.value === part); if (!found) return part; if (part === value) return found.label; list = found.children; }
  return value;
}).join(" / "));

function toggle() { open.value = !open.value; if (!open.value) hoverPath.value = []; }
function close() { open.value = false; hoverPath.value = []; }
function pickAt(columnIndex: number, option: CascaderOption) {
  const path = [...activePath.value.slice(0, columnIndex), option];
  if (option.children?.length) { hoverPath.value = path; return; }
  hoverPath.value = path;
  emit("update:modelValue", path.map((item) => item.value));
  emit("change", path.map((item) => item.label));
  close();
}
function isSelected(columnIndex: number, option: CascaderOption) {
  const current = activePath.value[columnIndex];
  return current ? current.value === option.value : false;
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) { event.stopPropagation(); close(); root.value?.querySelector<HTMLElement>(".select-trigger")?.focus(); }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown luma-cascader" :class="{ 'is-open': open }">
    <button class="select-trigger" type="button" aria-haspopup="listbox" :aria-expanded="open ? 'true' : 'false'" :aria-label="ariaLabel" @click="toggle">
      <span class="select-label" :class="{ 'is-placeholder': !modelValue.length }">{{ display || placeholder }}</span>
      <LumaIcon name="chevron-down" />
    </button>
    <div v-show="open" class="menu luma-cascader__menu" role="listbox" :aria-label="ariaLabel">
      <div v-for="(column, columnIndex) in columns" :key="columnIndex" class="luma-cascader__column">
        <button
          v-for="option in column"
          :key="option.value"
          class="menu__item luma-cascader__item"
          :class="{ 'is-selected': isSelected(columnIndex, option), 'is-active': activePath[columnIndex]?.value === option.value }"
          type="button"
          role="option"
          :aria-selected="isSelected(columnIndex, option) ? 'true' : 'false'"
          @mouseenter="option.children?.length && (hoverPath = [...activePath.slice(0, columnIndex), option])"
          @click="pickAt(columnIndex, option)"
        >
          <span>{{ option.label }}</span>
          <LumaIcon v-if="option.children?.length" name="chevron-right" />
          <LumaIcon v-else-if="isSelected(columnIndex, option)" name="check" />
        </button>
      </div>
    </div>
  </div>
</template>
