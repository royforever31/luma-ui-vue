<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "./LumaIcon.vue";

export interface SegmentedOption {
  value: string;
  label: string;
  icon?: string;
}

const props = withDefaults(defineProps<{
  modelValue: string;
  options: SegmentedOption[];
  fill?: boolean;
  ariaLabel?: string;
}>(), { fill: false, ariaLabel: "分段控制" });

const emit = defineEmits<{ "update:modelValue": [value: string]; change: [value: string] }>();

const root = ref<HTMLElement | null>(null);
const thumb = ref<HTMLElement | null>(null);
const enhanced = ref(false);
let observer: ResizeObserver | null = null;

function measure() {
  const wrap = root.value;
  const el = thumb.value;
  if (!wrap || !el || !wrap.offsetWidth) return;
  const active = wrap.querySelector<HTMLElement>(".segmented__btn.is-active");
  if (!active) return;
  el.style.width = `${active.offsetWidth}px`;
  el.style.height = `${active.offsetHeight}px`;
  el.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
  enhanced.value = true;
}

function select(value: string) {
  if (value === props.modelValue) return;
  emit("update:modelValue", value);
  emit("change", value);
}

watch(() => props.modelValue, () => nextTick(measure));
watch(() => props.options, () => nextTick(measure), { deep: true });

onMounted(() => {
  nextTick(measure);
  if (typeof ResizeObserver !== "undefined") {
    observer = new ResizeObserver(() => measure());
    if (root.value) observer.observe(root.value);
  } else {
    window.addEventListener("resize", measure);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => measure());
  window.setTimeout(measure, 220);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  window.removeEventListener("resize", measure);
});
</script>

<template>
  <div
    ref="root"
    class="segmented"
    :class="{ 'segmented--sm': true, 'segmented--fill': fill, 'is-enhanced': enhanced }"
    role="group"
    :aria-label="ariaLabel"
  >
    <span ref="thumb" class="segmented__thumb" aria-hidden="true"></span>
    <button
      v-for="option in options"
      :key="option.value"
      class="segmented__btn"
      :class="{ 'is-active': option.value === modelValue }"
      type="button"
      :aria-pressed="option.value === modelValue ? 'true' : 'false'"
      @click="select(option.value)"
    >
      <LumaIcon v-if="option.icon" :name="option.icon" />
      {{ option.label }}
    </button>
  </div>
</template>
