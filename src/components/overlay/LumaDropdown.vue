<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { clickOutside } from "@/directives/clickOutside";

const props = withDefaults(defineProps<{
  end?: boolean;
  menuClass?: string;
  ariaLabel?: string;
}>(), { end: false, menuClass: "" });

const open = ref(false);
const root = ref<HTMLElement | null>(null);

function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    open.value = false;
    root.value?.querySelector<HTMLElement>("[data-dropdown-trigger]")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
defineExpose({ open, close, toggle });
</script>

<template>
  <div
    ref="root"
    v-click-outside="close"
    class="dropdown"
    :class="{ 'is-open': open, 'dropdown--end': end }"
    :style="{ display: 'inline-flex' }"
  >
    <slot name="trigger" :open="open" :toggle="toggle">
      <button class="select-trigger" type="button" aria-haspopup="menu" data-dropdown-trigger :aria-expanded="open ? 'true' : 'false'" @click="toggle">
        <slot name="label" />
      </button>
    </slot>
    <div v-show="open" class="menu" :class="menuClass" role="menu" :aria-label="ariaLabel">
      <slot :close="close" />
    </div>
  </div>
</template>
