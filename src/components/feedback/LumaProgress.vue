<script setup lang="ts">
withDefaults(defineProps<{
  value: number;
  tone?: string;
  small?: boolean;
  large?: boolean;
}>(), { tone: "brand", small: false, large: false });
</script>

<template>
  <div
    class="progress"
    :class="{ 'progress--sm': small, 'progress--lg': large }"
    :data-tone="tone"
    role="progressbar"
    :aria-valuenow="value"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <span class="progress__bar" :style="{ width: `${Math.max(0, Math.min(100, value))}%` }"></span>
  </div>
</template>
