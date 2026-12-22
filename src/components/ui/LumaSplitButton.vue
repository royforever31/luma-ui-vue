<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import LumaButton from "./LumaButton.vue";
import LumaIcon from "./LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

const props = withDefaults(defineProps<{
  label: string;
  icon?: string;
  variant?: "primary" | "outline" | "gold" | "danger";
  ariaLabel?: string;
}>(), { variant: "primary", ariaLabel: "更多操作" });

const emit = defineEmits<{ primary: []; }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);

function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>(".split__caret")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="split dropdown" :class="{ 'is-open': open }">
    <LumaButton :variant="variant" :icon="icon" @click="emit('primary')">{{ label }}</LumaButton>
    <button
      class="btn btn--primary split__caret"
      type="button"
      aria-haspopup="menu"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-label="ariaLabel"
      @click="toggle"
    >
      <LumaIcon name="chevron-down" />
    </button>
    <div v-show="open" class="menu" role="menu" :aria-label="ariaLabel">
      <slot :close="close" />
    </div>
  </div>
</template>
