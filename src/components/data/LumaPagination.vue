<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaDropdown from "../overlay/LumaDropdown.vue";

const props = withDefaults(defineProps<{
  modelValue: number;
  total: number;
  ariaLabel?: string;
  simple?: boolean;
  pageSize?: number;
  pageSizes?: number[];
  showTotal?: boolean;
  showJumper?: boolean;
  showSizeChanger?: boolean;
  totalItems?: number;
}>(), { ariaLabel: "分页", simple: false, showTotal: false, showJumper: false, showSizeChanger: false, pageSizes: () => [10, 20, 50], totalItems: 0 });
const emit = defineEmits<{ "update:modelValue": [page: number]; "update:pageSize": [size: number] }>();
const root = ref<HTMLElement | null>(null);
const thumb = ref<HTMLElement | null>(null);
const ready = ref(false);
const jump = ref("");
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
function onJumpInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const cleaned = target.value.replace(/[^0-9]/g, "").slice(0, 4);
  jump.value = cleaned;
  target.value = cleaned;
}
function submitJump(close: () => void) {
  const parsed = parseInt(jump.value, 10);
  if (Number.isFinite(parsed)) setPage(parsed);
  jump.value = "";
  close();
}
function jumpToPage(page: number, close: () => void) {
  setPage(page);
  jump.value = "";
  close();
}
function onJumpKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") jump.value = "";
}
function choosePageSize(size: number) {
  if (size !== props.pageSize) emit("update:pageSize", size);
}
watch(() => [props.modelValue, props.total, props.pageSize], () => nextTick(measure));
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
  <div class="luma-pagination-wrap">
    <span v-if="showTotal && totalItems" class="luma-pagination__total">共 {{ totalItems }} 条</span>
    <nav v-if="simple" class="luma-pagination-simple" :aria-label="ariaLabel">
      <button class="page-btn" type="button" aria-label="上一页" :disabled="modelValue <= 1" @click="setPage(modelValue - 1)"><LumaIcon name="chevron-left" /></button>
      <span class="luma-pagination-simple__label">第 {{ modelValue }} / {{ total }} 页</span>
      <button class="page-btn" type="button" aria-label="下一页" :disabled="modelValue >= total" @click="setPage(modelValue + 1)"><LumaIcon name="chevron-right" /></button>
    </nav>
    <nav v-else ref="root" class="pagination" :class="{ 'is-enhanced': ready }" :aria-label="ariaLabel">
      <span ref="thumb" class="pagination__thumb" aria-hidden="true"></span>
      <button class="page-btn" type="button" aria-label="上一页" :disabled="modelValue <= 1" @click="setPage(modelValue - 1)"><LumaIcon name="chevron-left" /></button>
      <template v-for="(item, index) in pages" :key="`${item}-${index}`">
        <span v-if="item === 'ellipsis'" class="page-ellipsis">…</span>
        <button v-else class="page-btn" :class="{ 'is-active': item === modelValue }" type="button" :aria-current="item === modelValue ? 'page' : undefined" @click="setPage(item)">{{ item }}</button>
      </template>
      <button class="page-btn" type="button" aria-label="下一页" :disabled="modelValue >= total" @click="setPage(modelValue + 1)"><LumaIcon name="chevron-right" /></button>
    </nav>
    <div v-if="showJumper" class="luma-pagination__jumper">
      <LumaDropdown :end="true" menu-class="luma-pagination__jump-panel" aria-label="快速跳转页码">
        <template #trigger="{ open, toggle }">
          <button class="luma-pagination__jump-trigger" type="button" aria-haspopup="dialog" :aria-expanded="open ? 'true' : 'false'" aria-label="快速跳转页码" @click="toggle">
            <span class="jump-trigger__label">跳至</span>
            <span class="jump-trigger__value">{{ modelValue }}</span>
            <span class="jump-trigger__unit">页</span>
          </button>
        </template>
        <template #default="{ close }">
          <div class="pagination-jump-panel">
            <div class="pagination-jump-panel__head"><span>快速跳转到</span><span>共 {{ total }} 页</span></div>
            <div class="pagination-jump-panel__grid" role="group" aria-label="选择页码">
              <button
                v-for="pageNumber in total"
                :key="pageNumber"
                class="pagination-jump-panel__page"
                :class="{ 'is-active': pageNumber === modelValue }"
                type="button"
                :aria-label="`跳转到第 ${pageNumber} 页`"
                :aria-current="pageNumber === modelValue ? 'page' : undefined"
                @click="jumpToPage(pageNumber, close)"
              >{{ pageNumber }}</button>
            </div>
            <div class="pagination-jump-panel__custom">
              <span>自定义</span>
              <input
                :value="jump"
                class="input pagination-jump-panel__input"
                type="text"
                inputmode="numeric"
                pattern="[0-9]*"
                placeholder="页码"
                aria-label="自定义跳转页码"
                @input="onJumpInput"
                @keydown="onJumpKeydown"
                @keydown.enter.prevent="submitJump(close)"
              >
              <button class="btn btn--primary btn--sm pagination-jump-panel__go" type="button" @click="submitJump(close)">跳转</button>
            </div>
            <div class="pagination-jump-panel__hint">点击页码立即跳转，支持 Esc 关闭</div>
          </div>
        </template>
      </LumaDropdown>
    </div>
    <div v-if="showSizeChanger" class="luma-pagination__size">
      <span>每页</span>
      <LumaDropdown :end="true" menu-class="luma-pagination__menu" aria-label="每页条数">
        <template #trigger="{ open, toggle }">
          <button class="select-trigger luma-pagination__select-trigger" type="button" aria-haspopup="listbox" :aria-expanded="open ? 'true' : 'false'" aria-label="每页条数" @click="toggle">
            <span class="select-label">{{ pageSize }} 条</span>
            <LumaIcon name="chevron-down" />
          </button>
        </template>
        <template #default="{ close }">
          <button
            v-for="size in pageSizes"
            :key="size"
            class="menu__item"
            :class="{ 'is-selected': size === pageSize }"
            type="button"
            role="option"
            :aria-selected="size === pageSize ? 'true' : 'false'"
            @click="choosePageSize(size); close()"
          >
            <span>{{ size }} 条</span>
            <LumaIcon class="menu__check" name="check" />
          </button>
        </template>
      </LumaDropdown>
    </div>
  </div>
</template>
