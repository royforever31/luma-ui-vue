<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{
  modelValue: [number, number];
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  tone?: string;
  ariaLabel?: string;
}>(), { min: 0, max: 100, step: 1, suffix: "", tone: "brand", ariaLabel: "范围滑块" });
const emit = defineEmits<{ "update:modelValue": [value: [number, number]] }>();
const leftPct = computed(() => ((props.modelValue[0] - props.min) / (props.max - props.min)) * 100);
const rightPct = computed(() => ((props.modelValue[1] - props.min) / (props.max - props.min)) * 100);

function onMin(event: Event) {
  const value = Math.min(Number((event.target as HTMLInputElement).value), props.modelValue[1]);
  emit("update:modelValue", [value, props.modelValue[1]]);
}
function onMax(event: Event) {
  const value = Math.max(Number((event.target as HTMLInputElement).value), props.modelValue[0]);
  emit("update:modelValue", [props.modelValue[0], value]);
}
</script>

<template>
  <div class="luma-range-slider" :data-tone="tone">
    <div class="luma-range-slider__values">
      <span>{{ modelValue[0] }}{{ suffix }}</span>
      <span>{{ modelValue[1] }}{{ suffix }}</span>
    </div>
    <div class="luma-range-slider__track">
      <span class="luma-range-slider__fill" :style="{ left: `${leftPct}%`, width: `${Math.max(0, rightPct - leftPct)}%` }"></span>
      <input class="luma-range-slider__input" type="range" :min="min" :max="max" :step="step" :value="modelValue[0]" :aria-label="`${ariaLabel}最小值`" @input="onMin">
      <input class="luma-range-slider__input" type="range" :min="min" :max="max" :step="step" :value="modelValue[1]" :aria-label="`${ariaLabel}最大值`" @input="onMax">
    </div>
  </div>
</template>
