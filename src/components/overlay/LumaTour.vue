<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

export interface TourStep { title: string; description: string; target?: string; icon?: string; }
const props = withDefaults(defineProps<{
  open: boolean;
  steps: TourStep[];
  modelValue?: number;
  ariaLabel?: string;
}>(), { modelValue: 0, ariaLabel: "新手引导" });
const emit = defineEmits<{ "update:open": [value: boolean]; "update:modelValue": [index: number]; finish: []; skip: [] }>();
const index = ref(props.modelValue);
const targetRect = ref<{ x: number; y: number; width: number; height: number } | null>(null);
const current = computed(() => props.steps[index.value] || props.steps[0]);

function measure() {
  const step = current.value;
  if (!props.open || !step?.target) { targetRect.value = null; return; }
  const el = document.querySelector(step.target);
  if (!el) { targetRect.value = null; return; }
  el.scrollIntoView({ block: "center", behavior: "smooth" });
  window.setTimeout(() => {
    const r = el.getBoundingClientRect();
    targetRect.value = { x: r.x, y: r.y, width: r.width, height: r.height };
  }, 260);
}
watch(() => [props.open, index.value], () => { index.value = props.modelValue; nextTick(measure); });
watch(() => props.modelValue, (value) => { index.value = value; nextTick(measure); });
watch(() => props.open, (value) => { if (value) { index.value = props.modelValue; nextTick(measure); } else targetRect.value = null; });

function go(next: number) {
  index.value = Math.max(0, Math.min(props.steps.length - 1, next));
  emit("update:modelValue", index.value);
  measure();
}
function finish() { emit("update:open", false); emit("finish"); }
function skip() { emit("update:open", false); emit("skip"); }
function onKeydown(event: KeyboardEvent) {
  if (!props.open) return;
  if (event.key === "Escape") { event.stopPropagation(); skip(); }
  if (event.key === "ArrowRight") go(index.value + 1);
  if (event.key === "ArrowLeft") go(index.value - 1);
}
let resizeHandler: (() => void) | null = null;
onMounted(() => {
  document.addEventListener("keydown", onKeydown);
  resizeHandler = () => measure();
  window.addEventListener("resize", resizeHandler);
  window.addEventListener("scroll", resizeHandler, true);
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  if (resizeHandler) { window.removeEventListener("resize", resizeHandler); window.removeEventListener("scroll", resizeHandler, true); }
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open && current" class="luma-tour" role="dialog" aria-modal="true" :aria-label="ariaLabel">
      <div v-if="targetRect" class="luma-tour__spotlight" :style="{ left: `${targetRect.x - 6}px`, top: `${targetRect.y - 6}px`, width: `${targetRect.width + 12}px`, height: `${targetRect.height + 12}px` }"></div>
      <div v-else class="luma-tour__backdrop"></div>
      <div class="luma-tour__card" :class="{ 'has-target': !!targetRect }">
        <div class="luma-tour__head">
          <span class="icon-tile" data-tone="brand"><LumaIcon :name="current.icon || 'sparkles'" /></span>
          <div><b>{{ current.title }}</b><span>步骤 {{ index + 1 }} / {{ steps.length }}</span></div>
          <button class="icon-btn icon-btn--sm" type="button" aria-label="跳过引导" @click="skip"><LumaIcon name="x" /></button>
        </div>
        <p class="luma-tour__desc">{{ current.description }}</p>
        <div class="luma-tour__foot">
          <div class="luma-tour__dots"><i v-for="(step, i) in steps" :key="step.title" :class="{ 'is-active': i === index }"></i></div>
          <div class="luma-tour__actions">
            <button class="btn btn--ghost btn--sm" type="button" @click="skip">跳过</button>
            <button v-if="index > 0" class="btn btn--outline btn--sm" type="button" @click="go(index - 1)">上一步</button>
            <button v-if="index < steps.length - 1" class="btn btn--primary btn--sm" type="button" @click="go(index + 1)">下一步</button>
            <button v-else class="btn btn--primary btn--sm" type="button" @click="finish">完成引导</button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
