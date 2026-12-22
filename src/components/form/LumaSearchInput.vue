<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

withDefaults(defineProps<{
  modelValue: string;
  placeholder?: string;
  shortcut?: string;
  ariaLabel?: string;
  clearable?: boolean;
}>(), { placeholder: "搜索…", shortcut: "", ariaLabel: "搜索", clearable: true });
const emit = defineEmits<{ "update:modelValue": [value: string]; search: [value: string]; clear: []; shortcut: [] }>();
const input = ref<HTMLInputElement | null>(null);

function onInput(event: Event) {
  const value = (event.target as HTMLInputElement).value;
  emit("update:modelValue", value);
  emit("search", value);
}
function clear() {
  emit("update:modelValue", "");
  emit("search", "");
  emit("clear");
  input.value?.focus();
}
function focus() { input.value?.focus(); }
defineExpose({ focus });
</script>

<template>
  <div class="search-box luma-search-input">
    <LumaIcon class="input__icon" name="search" />
    <input ref="input" class="input" type="search" :value="modelValue" :placeholder="placeholder" :aria-label="ariaLabel" @input="onInput">
    <button v-if="clearable && modelValue" class="input__action luma-search-input__clear" type="button" aria-label="清除搜索" @click="clear"><LumaIcon name="x" /></button>
    <button v-else-if="shortcut" class="kbd luma-search-input__kbd" type="button" @click="emit('shortcut')">{{ shortcut }}</button>
  </div>
</template>
