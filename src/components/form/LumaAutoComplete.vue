<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

const props = withDefaults(defineProps<{
  modelValue: string;
  options: string[];
  placeholder?: string;
  ariaLabel?: string;
}>(), { placeholder: "输入关键词…", ariaLabel: "自动完成" });
const emit = defineEmits<{ "update:modelValue": [value: string]; select: [value: string]; search: [value: string] }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const inputEl = ref<HTMLInputElement | null>(null);
const suggestions = computed(() => {
  const q = props.modelValue.trim().toLowerCase();
  if (!q) return props.options.slice(0, 8);
  return props.options.filter((item) => item.toLowerCase().includes(q)).slice(0, 8);
});
function onInput(event: Event) {
  const value = (event.target as HTMLInputElement).value;
  emit("update:modelValue", value);
  emit("search", value);
  open.value = true;
}
function pick(value: string) {
  emit("update:modelValue", value);
  emit("select", value);
  open.value = false;
}
function close() { open.value = false; }
function clear() {
  emit("update:modelValue", "");
  emit("search", "");
  open.value = false;
  inputEl.value?.focus();
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) { event.stopPropagation(); close(); }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown luma-autocomplete" :class="{ 'is-open': open }">
    <div class="search-box">
      <LumaIcon class="input__icon" name="search" />
      <input ref="inputEl" class="input" type="search" :value="modelValue" :placeholder="placeholder" :aria-label="ariaLabel" role="combobox" :aria-expanded="open ? 'true' : 'false'" @focus="open = true" @input="onInput">
      <button v-if="modelValue" class="input__action luma-autocomplete__clear" type="button" aria-label="清除输入" @click="clear"><LumaIcon name="x" /></button>
    </div>
    <div v-show="open && suggestions.length" class="menu luma-autocomplete__menu" role="listbox">
      <button v-for="item in suggestions" :key="item" class="menu__item" type="button" role="option" @click="pick(item)">
        <LumaIcon name="search" />{{ item }}
      </button>
    </div>
  </div>
</template>
