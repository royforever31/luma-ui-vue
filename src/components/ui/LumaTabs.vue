<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "./LumaIcon.vue";

export interface TabOption {
  value: string;
  label: string;
  icon?: string;
  count?: number | string;
  closable?: boolean;
}

const props = withDefaults(defineProps<{
  modelValue: string;
  options: TabOption[];
  variant?: "underline" | "pill" | "card" | "vertical";
  ariaLabel?: string;
  addable?: boolean;
  closable?: boolean;
}>(), { variant: "underline", ariaLabel: "标签页", addable: false, closable: false });

const emit = defineEmits<{
  "update:modelValue": [value: string];
  change: [value: string];
  close: [value: string];
  add: [];
}>();

const root = ref<HTMLElement | null>(null);
const indicator = ref<HTMLElement | null>(null);
const ready = ref(false);
let observer: ResizeObserver | null = null;
const hasIndicator = () => props.variant === "underline" || props.variant === "pill";

function measure() {
  const wrap = root.value;
  const el = indicator.value;
  if (!wrap || !el || !wrap.offsetWidth || !hasIndicator()) return;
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
function closeTab(option: TabOption) {
  emit("close", option.value);
  if (option.value === props.modelValue) {
    const rest = props.options.filter((item) => item.value !== option.value);
    if (rest.length) select(rest[Math.max(0, props.options.indexOf(option) - 1)]?.value || rest[0].value);
  }
}

function onKeydown(event: KeyboardEvent, index: number) {
  const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  let next = index;
  const isVertical = props.variant === "vertical";
  if (event.key === "ArrowLeft" || (isVertical && event.key === "ArrowUp")) next = (index - 1 + props.options.length) % props.options.length;
  if (event.key === "ArrowRight" || (isVertical && event.key === "ArrowDown")) next = (index + 1) % props.options.length;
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
  } else window.addEventListener("resize", measure);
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
    :class="[variant === 'pill' ? 'tabs--pill' : '', variant === 'card' ? 'tabs--card' : '', variant === 'vertical' ? 'tabs--vertical' : '']"
    :role="variant === 'vertical' ? 'tablist' : 'tablist'"
    :aria-orientation="variant === 'vertical' ? 'vertical' : 'horizontal'"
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
      <span class="tab__label">{{ tab.label }}</span>
      <span v-if="tab.count !== undefined" class="tab__count">{{ tab.count }}</span>
      <span
        v-if="tab.closable || closable"
        class="tab__close"
        role="button"
        tabindex="-1"
        aria-label="关闭标签"
        @click.stop="closeTab(tab)"
      ><LumaIcon name="x" /></span>
    </button>
    <button v-if="addable" class="tab__add" type="button" aria-label="新增标签" @click="emit('add')"><LumaIcon name="plus" /></button>
    <span v-if="variant === 'pill'" ref="indicator" class="tabs__thumb" aria-hidden="true"></span>
    <span v-else-if="variant === 'underline'" ref="indicator" class="tabs__line" aria-hidden="true"></span>
  </div>
</template>
