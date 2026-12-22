<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

withDefaults(defineProps<{
  icon: string;
  label: string;
  surface?: boolean;
  dot?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  tooltip?: string;
}>(), { surface: false, dot: false, disabled: false, type: "button" });
</script>

<template>
  <button
    :type="type"
    class="icon-btn"
    :class="{ 'icon-btn--surface': surface, 'has-dot': dot }"
    :aria-label="label"
    :disabled="disabled"
    :data-tip="tooltip"
  >
    <LumaIcon :name="icon" />
  </button>
</template>
