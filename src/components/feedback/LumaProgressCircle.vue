<script setup lang="ts">
import { computed } from "vue";
const props = withDefaults(defineProps<{
  value: number;
  size?: number;
  stroke?: number;
  tone?: string;
  label?: string;
  showValue?: boolean;
}>(), { size: 96, stroke: 8, tone: "brand", showValue: true });
const radius = computed(() => (props.size - props.stroke) / 2);
const circumference = computed(() => 2 * Math.PI * radius.value);
const offset = computed(() => circumference.value * (1 - Math.max(0, Math.min(100, props.value)) / 100));
</script>

<template>
  <div class="luma-progress-circle" :data-tone="tone" :style="{ width: `${size}px`, height: `${size}px` }" role="img" :aria-label="label || `进度 ${value}%`">
    <svg :viewBox="`0 0 ${size} ${size}`" aria-hidden="true">
      <circle class="luma-progress-circle__track" :cx="size / 2" :cy="size / 2" :r="radius" fill="none" :stroke-width="stroke"></circle>
      <circle class="luma-progress-circle__bar" :cx="size / 2" :cy="size / 2" :r="radius" fill="none" :stroke-width="stroke" stroke-linecap="round" :stroke-dasharray="circumference" :stroke-dashoffset="offset"></circle>
    </svg>
    <div class="luma-progress-circle__content">
      <b v-if="showValue">{{ value }}%</b>
      <span v-if="label">{{ label }}</span>
    </div>
  </div>
</template>
