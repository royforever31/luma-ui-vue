<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { clickOutside } from "@/directives/clickOutside";

withDefaults(defineProps<{ end?: boolean; wide?: boolean; ariaLabel?: string }>(), { end: false, wide: false, ariaLabel: "气泡卡片" });
const open = ref(false);
const root = ref<HTMLElement | null>(null);
function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>("[data-popover-trigger]")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown luma-popover" :class="{ 'is-open': open, 'dropdown--end': end }">
    <slot name="trigger" :open="open" :toggle="toggle">
      <button class="btn btn--outline" type="button" data-popover-trigger aria-haspopup="dialog" :aria-expanded="open ? 'true' : 'false'" @click="toggle"><slot name="label" /></button>
    </slot>
    <div v-show="open" class="popover" :class="{ 'luma-popover__wide': wide }" role="dialog" :aria-label="ariaLabel">
      <slot :close="close" />
    </div>
  </div>
</template>
