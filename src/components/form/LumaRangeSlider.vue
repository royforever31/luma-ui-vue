<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";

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
const local = ref<[number, number]>([props.modelValue[0], props.modelValue[1]]);
const bump = ref(false);
let bumpTimer: number | undefined;
const track = ref<HTMLElement | null>(null);
let animFrame: number | null = null;
let animating = false;

const leftPct = computed(() => ((local.value[0] - props.min) / (props.max - props.min)) * 100);
const rightPct = computed(() => ((local.value[1] - props.min) / (props.max - props.min)) * 100);

watch(() => props.modelValue, (value) => {
  if (!animating) local.value = [value[0], value[1]];
  bump.value = false;
  window.requestAnimationFrame(() => { bump.value = true; });
  window.clearTimeout(bumpTimer);
  bumpTimer = window.setTimeout(() => { bump.value = false; }, 260);
}, { deep: true });

function snap(value: number) {
  const stepped = Math.round((value - props.min) / props.step) * props.step + props.min;
  const clamped = Math.min(props.max, Math.max(props.min, stepped));
  return Number(clamped.toFixed(4));
}
function emitValue(pair: [number, number]) {
  local.value = [pair[0], pair[1]];
  emit("update:modelValue", [pair[0], pair[1]]);
}
function stopAnim() {
  if (animFrame !== null) {
    cancelAnimationFrame(animFrame);
    animFrame = null;
  }
  animating = false;
}
function onMin(event: Event) {
  stopAnim();
  const value = Math.min(Number((event.target as HTMLInputElement).value), local.value[1]);
  emitValue([value, local.value[1]]);
}
function onMax(event: Event) {
  stopAnim();
  const value = Math.max(Number((event.target as HTMLInputElement).value), local.value[0]);
  emitValue([local.value[0], value]);
}
function animateThumb(index: 0 | 1, target: number) {
  stopAnim();
  const from = local.value[index];
  if (from === target) return;
  const other = index === 0 ? local.value[1] : local.value[0];
  const start = performance.now();
  const duration = 240;
  animating = true;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const raw = index === 0 ? from + (Math.min(target, other) - from) * eased : from + (Math.max(target, other) - from) * eased;
    const value = t >= 1
      ? (index === 0 ? Math.min(target, other) : Math.max(target, other))
      : snap(raw);
    const pair: [number, number] = index === 0 ? [value, other] : [other, value];
    local.value = pair;
    emit("update:modelValue", [pair[0], pair[1]]);
    if (t < 1) {
      animFrame = window.requestAnimationFrame(tick);
    } else {
      animFrame = null;
      animating = false;
    }
  };
  animFrame = window.requestAnimationFrame(tick);
}
function onTrackPointerDown(event: PointerEvent) {
  if ((event.target as HTMLElement).closest(".luma-range-slider__input")) {
    stopAnim();
    return;
  }
  if (!track.value) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  const rect = track.value.getBoundingClientRect();
  if (!rect.width) return;
  const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  const raw = snap(props.min + ratio * (props.max - props.min));
  const [a, b] = local.value;
  if (Math.abs(raw - a) <= Math.abs(raw - b)) animateThumb(0, Math.min(raw, b));
  else animateThumb(1, Math.max(raw, a));
  event.preventDefault();
}
onBeforeUnmount(() => {
  stopAnim();
  window.clearTimeout(bumpTimer);
});
</script>

<template>
  <div class="luma-range-slider" :data-tone="tone">
    <div class="luma-range-slider__values" :class="{ 'is-bump': bump }">
      <span>{{ local[0] }}{{ suffix }}</span>
      <span>{{ local[1] }}{{ suffix }}</span>
    </div>
    <div ref="track" class="luma-range-slider__track" @pointerdown="onTrackPointerDown">
      <span class="luma-range-slider__fill" :style="{ left: `${leftPct}%`, width: `${Math.max(0, rightPct - leftPct)}%` }"></span>
      <input class="luma-range-slider__input" type="range" :min="min" :max="max" :step="step" :value="local[0]" :aria-label="`${ariaLabel}最小值`" @input="onMin">
      <input class="luma-range-slider__input" type="range" :min="min" :max="max" :step="step" :value="local[1]" :aria-label="`${ariaLabel}最大值`" @input="onMax">
    </div>
  </div>
</template>
