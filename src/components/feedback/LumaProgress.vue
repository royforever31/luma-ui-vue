<script setup lang="ts">
withDefaults(defineProps<{
  value: number;
  tone?: string;
  small?: boolean;
  large?: boolean;
  striped?: boolean;
  animated?: boolean;
}>(), { tone: "brand", small: false, large: false, striped: false, animated: false });
</script>

<template>
  <div
    class="progress"
    :class="{ 'progress--sm': small, 'progress--lg': large, 'progress--striped': striped, 'progress--animated': animated }"
    :data-tone="tone"
    role="progressbar"
    :aria-valuenow="value"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <span class="progress__bar" :style="{ width: `${Math.max(0, Math.min(100, value))}%` }"></span>
  </div>
</template>
