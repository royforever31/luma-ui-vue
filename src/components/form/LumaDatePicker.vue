<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

const props = withDefaults(defineProps<{
  modelValue: string;
  placeholder?: string;
  min?: string;
  max?: string;
  ariaLabel?: string;
  clearable?: boolean;
  bare?: boolean;
}>(), { placeholder: "选择日期", clearable: false, ariaLabel: "选择日期", bare: false });
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);

function pad2(n: number) { return n < 10 ? `0${n}` : String(n); }
function isoDate(d: Date) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
function parse(value: string) { const [y, m, d] = String(value || "").split("-").map(Number); return new Date(y || 2025, (m || 1) - 1, d || 1); }
const view = ref(parse(props.modelValue || "2025-05-20"));
view.value = new Date(view.value.getFullYear(), view.value.getMonth(), 1);

const monthLabel = computed(() => `${view.value.getFullYear()} 年 ${view.value.getMonth() + 1} 月`);
const cells = computed(() => {
  const y = view.value.getFullYear(), m = view.value.getMonth();
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const list: Array<{ key: string; day: number; iso?: string; muted?: boolean; selected?: boolean; disabled?: boolean }> = [];
  for (let i = 0; i < firstDow; i++) list.push({ key: `p${i}`, day: prevDays - firstDow + i + 1, muted: true });
  for (let d = 1; d <= days; d++) {
    const iso = isoDate(new Date(y, m, d));
    list.push({ key: iso, day: d, iso, selected: props.modelValue === iso, disabled: (!!props.min && iso < props.min) || (!!props.max && iso > props.max) });
  }
  const rest = (7 - ((firstDow + days) % 7)) % 7;
  for (let i = 1; i <= rest; i++) list.push({ key: `n${i}`, day: i, muted: true });
  return list;
});

function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function openPicker() { open.value = true; }
defineExpose({ openPicker });
function move(delta: number) { view.value = new Date(view.value.getFullYear(), view.value.getMonth() + delta, 1); }
function pick(cell: { iso?: string; muted?: boolean; disabled?: boolean }) {
  if (!cell.iso || cell.muted || cell.disabled) return;
  emit("update:modelValue", cell.iso);
  close();
}
function clear() { emit("update:modelValue", ""); close(); }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) { event.stopPropagation(); close(); root.value?.querySelector<HTMLElement>(".select-trigger")?.focus(); }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
watch(() => props.modelValue, (value) => { if (!value) return; const d = parse(value); view.value = new Date(d.getFullYear(), d.getMonth(), 1); });
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown date-range date-picker" :class="{ 'is-open': open, 'date-picker--bare': bare }">
    <button class="select-trigger" type="button" aria-haspopup="dialog" :aria-expanded="open ? 'true' : 'false'" :aria-label="ariaLabel" @click="toggle">
      <span class="select-trigger__lead"><LumaIcon v-if="!bare" name="calendar" /><span :class="{ 'is-placeholder': !modelValue }">{{ modelValue || placeholder }}</span></span>
      <LumaIcon v-if="!bare" name="chevron-down" />
    </button>
    <div v-show="open" class="menu date-range__menu" role="dialog" :aria-label="ariaLabel">
      <div class="calendar">
        <div class="calendar__head">
          <span>{{ monthLabel }}</span>
          <span class="calendar__nav">
            <button class="icon-btn icon-btn--sm" type="button" aria-label="上个月" @click="move(-1)"><LumaIcon name="chevron-left" /></button>
            <button class="icon-btn icon-btn--sm" type="button" aria-label="下个月" @click="move(1)"><LumaIcon name="chevron-right" /></button>
          </span>
        </div>
        <div class="calendar__grid" role="grid">
          <span v-for="dow in ['一', '二', '三', '四', '五', '六', '日']" :key="dow" class="calendar__dow">{{ dow }}</span>
          <template v-for="cell in cells" :key="cell.key">
            <button v-if="cell.muted" class="calendar__day is-muted" type="button" disabled>{{ cell.day }}</button>
            <button v-else class="calendar__day" :class="{ 'is-selected': cell.selected, 'is-disabled': cell.disabled }" type="button" :disabled="cell.disabled" :aria-pressed="cell.selected ? 'true' : 'false'" :aria-label="cell.iso" @click="pick(cell)">{{ cell.day }}</button>
          </template>
        </div>
      </div>
      <div v-if="clearable" class="date-picker__foot"><button class="btn btn--ghost btn--sm" type="button" @click="clear">清除日期</button></div>
    </div>
  </div>
</template>
