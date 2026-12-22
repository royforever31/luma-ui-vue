<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "./LumaIcon.vue";

export interface TabOption {
  value: string;
  label: string;
  icon?: string;
  count?: number | string;
}

const props = withDefaults(defineProps<{
  modelValue: string;
  options: TabOption[];
  variant?: "underline" | "pill";
  ariaLabel?: string;
}>(), { variant: "underline", ariaLabel: "标签页" });

const emit = defineEmits<{ "update:modelValue": [value: string]; change: [value: string] }>();

const root = ref<HTMLElement | null>(null);
const indicator = ref<HTMLElement | null>(null);
const ready = ref(false);
let observer: ResizeObserver | null = null;

function measure() {
  const wrap = root.value;
  const el = indicator.value;
  if (!wrap || !el || !wrap.offsetWidth) return;
  const active = wrap.querySelector<HTMLElement>(".tab.is-active");
  if (!active) return;
  if (props.variant === "pill") {
    el.style.width = `${active.offsetWidth}px`;
    el.style.height = `${active.offsetHeight}px`;
    el.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
    wrap.classList.add("is-ready");
  } else {
    el.style.width = `${active.offsetWidth}px`;
    el.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
    wrap.classList.add("is-line-ready");
  }
  ready.value = true;
}

function select(value: string) {
  if (value === props.modelValue) return;
  emit("update:modelValue", value);
  emit("change", value);
}

function onKeydown(event: KeyboardEvent, index: number) {
  const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  let next = index;
  if (event.key === "ArrowLeft") next = (index - 1 + props.options.length) % props.options.length;
  if (event.key === "ArrowRight") next = (index + 1) % props.options.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = props.options.length - 1;
  select(props.options[next].value);
  nextTick(() => {
    root.value?.querySelectorAll<HTMLElement>(".tab")[next]?.focus();
  });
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
    class="tabs"
    :class="{ 'tabs--pill': variant === 'pill' }"
    role="tablist"
    :aria-label="ariaLabel"
  >
    <button
      v-for="(tab, index) in options"
      :key="tab.value"
      class="tab"
      :class="{ 'is-active': tab.value === modelValue }"
      type="button"
      role="tab"
      :aria-selected="tab.value === modelValue ? 'true' : 'false'"
      :tabindex="tab.value === modelValue ? 0 : -1"
      @click="select(tab.value)"
      @keydown="onKeydown($event, index)"
    >
      <LumaIcon v-if="tab.icon" :name="tab.icon" />
      {{ tab.label }}
      <span v-if="tab.count !== undefined" class="tab__count">{{ tab.count }}</span>
    </button>
    <span v-if="variant === 'pill'" ref="indicator" class="tabs__thumb" aria-hidden="true"></span>
    <span v-else ref="indicator" class="tabs__line" aria-hidden="true"></span>
  </div>
</template>
