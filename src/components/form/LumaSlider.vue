<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";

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
const local = ref(props.modelValue);
const bump = ref(false);
let bumpTimer: number | undefined;
let animFrame: number | null = null;
let animating = false;
const percent = computed(() => ((local.value - props.min) / (props.max - props.min)) * 100);

watch(() => props.modelValue, (value) => {
  if (!animating) local.value = value;
  bump.value = false;
  window.requestAnimationFrame(() => { bump.value = true; });
  window.clearTimeout(bumpTimer);
  bumpTimer = window.setTimeout(() => { bump.value = false; }, 260);
});

function snap(value: number) {
  const stepped = Math.round((value - props.min) / props.step) * props.step + props.min;
  const clamped = Math.min(props.max, Math.max(props.min, stepped));
  return Number(clamped.toFixed(4));
}
function stopAnim() {
  if (animFrame !== null) {
    cancelAnimationFrame(animFrame);
    animFrame = null;
  }
  animating = false;
}
function commit(value: number) {
  local.value = value;
  emit("update:modelValue", value);
}
function onInput(event: Event) {
  stopAnim();
  const value = Number((event.target as HTMLInputElement).value);
  commit(value);
}
function animateTo(target: number) {
  stopAnim();
  const from = local.value;
  if (from === target) return;
  const start = performance.now();
  const duration = 240;
  animating = true;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = t >= 1 ? target : snap(from + (target - from) * eased);
    commit(value);
    if (t < 1) animFrame = window.requestAnimationFrame(tick);
    else { animFrame = null; animating = false; }
  };
  animFrame = window.requestAnimationFrame(tick);
}
function onTrackPointerDown(event: PointerEvent) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  const input = event.currentTarget as HTMLInputElement;
  const rect = input.getBoundingClientRect();
  if (!rect.width) return;
  const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  const target = snap(props.min + ratio * (props.max - props.min));
  const thumbX = rect.left + rect.width * (percent.value / 100);
  if (Math.abs(event.clientX - thumbX) <= 14) {
    stopAnim();
    return;
  }
  event.preventDefault();
  animateTo(target);
}
onBeforeUnmount(() => {
  stopAnim();
  window.clearTimeout(bumpTimer);
});
</script>

<template>
  <div class="range-wrap" :data-tone="tone">
    <input
      class="range"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="local"
      :aria-label="ariaLabel"
      :aria-valuetext="`${local}${suffix}`"
      :style="{ '--val': `${percent}%` }"
      @input="onInput"
      @pointerdown="onTrackPointerDown"
    >
    <span class="range-value" :class="{ 'is-bump': bump }">{{ local }}{{ suffix }}</span>
  </div>
</template>
