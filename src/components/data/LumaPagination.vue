<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{ modelValue: number; total: number; ariaLabel?: string }>(), { ariaLabel: "分页" });
const emit = defineEmits<{ "update:modelValue": [page: number] }>();
const root = ref<HTMLElement | null>(null);
const thumb = ref<HTMLElement | null>(null);
const ready = ref(false);
let observer: ResizeObserver | null = null;

const pages = computed<Array<number | "ellipsis">>(() => {
  const total = Math.max(1, props.total);
  const current = props.modelValue;
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const list: Array<number | "ellipsis"> = [1];
  if (current > 3) list.push("ellipsis");
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) list.push(p);
  if (current < total - 2) list.push("ellipsis");
  list.push(total);
  return list;
});

function measure() {
  const wrap = root.value;
  const el = thumb.value;
  if (!wrap || !el || !wrap.offsetWidth) return;
  const active = wrap.querySelector<HTMLElement>(".page-btn.is-active");
  if (!active) return;
  el.style.width = `${active.offsetWidth}px`;
  el.style.height = `${active.offsetHeight}px`;
  el.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
  ready.value = true;
}
function setPage(page: number) {
  const next = Math.max(1, Math.min(props.total, page));
  if (next === props.modelValue) return;
  emit("update:modelValue", next);
}
watch(() => [props.modelValue, props.total], () => nextTick(measure));
onMounted(() => {
  nextTick(measure);
  if (typeof ResizeObserver !== "undefined") {
    observer = new ResizeObserver(measure);
    if (root.value) observer.observe(root.value);
  } else window.addEventListener("resize", measure);
});
onBeforeUnmount(() => {
  observer?.disconnect();
  window.removeEventListener("resize", measure);
});
</script>

<template>
  <nav ref="root" class="pagination" :class="{ 'is-enhanced': ready }" :aria-label="ariaLabel">
    <span ref="thumb" class="pagination__thumb" aria-hidden="true"></span>
    <button class="page-btn" type="button" aria-label="上一页" :disabled="modelValue <= 1" @click="setPage(modelValue - 1)">
      <LumaIcon name="chevron-left" />
    </button>
    <template v-for="(item, index) in pages" :key="`${item}-${index}`">
      <span v-if="item === 'ellipsis'" class="page-ellipsis">…</span>
      <button
        v-else
        class="page-btn"
        :class="{ 'is-active': item === modelValue }"
        type="button"
        :aria-current="item === modelValue ? 'page' : undefined"
        @click="setPage(item)"
      >{{ item }}</button>
    </template>
    <button class="page-btn" type="button" aria-label="下一页" :disabled="modelValue >= total" @click="setPage(modelValue + 1)">
      <LumaIcon name="chevron-right" />
    </button>
  </nav>
</template>
