<script setup lang="ts">
import { computed, ref, watch } from "vue";

const props = withDefaults(defineProps<{
  modelValue: number;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  tone?: string;
  ariaLabel?: string;
}>(), { min: 0, max: 100, step: 1, suffix: "%", tone: "brand", ariaLabel: "滑块" });

const emit = defineEmits<{ "update:modelValue": [value: number] }>();
const bump = ref(false);
let bumpTimer: number | undefined;
const percent = computed(() => ((props.modelValue - props.min) / (props.max - props.min)) * 100);

watch(() => props.modelValue, () => {
  bump.value = false;
  window.requestAnimationFrame(() => { bump.value = true; });
  window.clearTimeout(bumpTimer);
  bumpTimer = window.setTimeout(() => { bump.value = false; }, 260);
});

function onInput(event: Event) {
  const value = Number((event.target as HTMLInputElement).value);
  emit("update:modelValue", value);
}
</script>

<template>
  <div class="range-wrap" :data-tone="tone">
    <input
      class="range"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="modelValue"
      :aria-label="ariaLabel"
      :aria-valuetext="`${modelValue}${suffix}`"
      :style="{ '--val': `${percent}%` }"
      @input="onInput"
    >
    <span class="range-value" :class="{ 'is-bump': bump }">{{ modelValue }}{{ suffix }}</span>
  </div>
</template>
