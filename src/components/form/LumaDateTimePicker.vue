<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

export interface DateTimeValue { date: string; time: string; }

const props = withDefaults(defineProps<{
  modelValue: DateTimeValue;
  ariaLabel?: string;
  from?: string;
  to?: string;
  step?: number;
}>(), { ariaLabel: "日期时间", from: "08:00", to: "20:00", step: 30 });
const emit = defineEmits<{ "update:modelValue": [value: DateTimeValue] }>();
const root = ref<HTMLElement | null>(null);
const timeList = ref<HTMLElement | null>(null);
const open = ref(false);

function pad2(n: number) { return n < 10 ? `0${n}` : String(n); }
function isoDate(d: Date) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
function parse(value: string) {
  const [y, m, d] = String(value || "").split("-").map(Number);
  return new Date(y || 2025, (m || 1) - 1, d || 1);
}
const view = ref(parse(props.modelValue.date || "2025-05-20"));
view.value = new Date(view.value.getFullYear(), view.value.getMonth(), 1);

const monthLabel = computed(() => `${view.value.getFullYear()} 年 ${view.value.getMonth() + 1} 月`);
const cells = computed(() => {
  const y = view.value.getFullYear();
  const m = view.value.getMonth();
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const list: Array<{ key: string; day: number; iso?: string; muted?: boolean; selected?: boolean }> = [];
  for (let i = 0; i < firstDow; i++) list.push({ key: `p${i}`, day: prevDays - firstDow + i + 1, muted: true });
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = isoDate(new Date(y, m, day));
    list.push({ key: iso, day, iso, selected: props.modelValue.date === iso });
  }
  const total = firstDow + daysInMonth;
  const rest = (7 - (total % 7)) % 7;
  for (let i = 1; i <= rest; i++) list.push({ key: `n${i}`, day: i, muted: true });
  return list;
});

function parseHM(value: string) {
  const [h, m] = String(value).split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}
function hm(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h < 10 ? "0" : ""}${h}:${m < 10 ? "0" : ""}${m}`;
}
const timeOptions = computed(() => {
  const list: string[] = [];
  for (let m = parseHM(props.from); m <= parseHM(props.to); m += props.step) list.push(hm(m));
  return list;
});

function scrollSelectedTime() {
  const list = timeList.value;
  const selected = list?.querySelector<HTMLElement>(".menu__item.is-selected");
  if (!list || !selected) return;
  const box = list.getBoundingClientRect();
  const item = selected.getBoundingClientRect();
  if (item.top < box.top || item.bottom > box.bottom) {
    list.scrollTop += item.top - box.top - (box.height - item.height) / 2;
  }
}
function toggle() {
  open.value = !open.value;
  if (open.value) nextTick(scrollSelectedTime);
}
function close() { open.value = false; }
function moveMonth(delta: number) {
  view.value = new Date(view.value.getFullYear(), view.value.getMonth() + delta, 1);
}
function pickDay(cell: { iso?: string; muted?: boolean }) {
  if (!cell.iso || cell.muted) return;
  emit("update:modelValue", { ...props.modelValue, date: cell.iso });
}
function pickTime(value: string) {
  emit("update:modelValue", { ...props.modelValue, time: value });
  window.setTimeout(close, 140);
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>(".datetime-picker__inputs")?.focus();
  }
}
watch(() => props.modelValue.date, (value) => {
  if (!value) return;
  const d = parse(value);
  view.value = new Date(d.getFullYear(), d.getMonth(), 1);
});
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown luma-datetime-picker" :class="{ 'is-open': open }">
    <button class="datetime-picker__inputs" type="button" aria-haspopup="dialog" :aria-expanded="open ? 'true' : 'false'" :aria-label="ariaLabel" @click="toggle">
      <LumaIcon class="datetime-picker__icon" name="calendar" />
      <span class="datetime-picker__date">{{ modelValue.date || "选择日期" }}</span>
      <span class="datetime-picker__divider" aria-hidden="true"></span>
      <span class="datetime-picker__time">{{ modelValue.time || "选择时间" }}</span>
    </button>
    <div v-show="open" class="menu luma-datetime-panel" role="dialog" :aria-label="ariaLabel">
      <div class="datetime-picker__panel">
        <div class="datetime-picker__cal">
          <div class="calendar">
            <div class="calendar__head">
              <span>{{ monthLabel }}</span>
              <span class="calendar__nav">
                <button class="icon-btn icon-btn--sm" type="button" aria-label="上个月" @click="moveMonth(-1)"><LumaIcon name="chevron-left" /></button>
                <button class="icon-btn icon-btn--sm" type="button" aria-label="下个月" @click="moveMonth(1)"><LumaIcon name="chevron-right" /></button>
              </span>
            </div>
            <div class="calendar__grid" role="grid">
              <span v-for="dow in ['一', '二', '三', '四', '五', '六', '日']" :key="dow" class="calendar__dow">{{ dow }}</span>
              <template v-for="cell in cells" :key="cell.key">
                <button v-if="cell.muted" class="calendar__day is-muted" type="button" disabled>{{ cell.day }}</button>
                <button v-else class="calendar__day" :class="{ 'is-selected': cell.selected }" type="button" :aria-pressed="cell.selected ? 'true' : 'false'" :aria-label="cell.iso" @click="pickDay(cell)">{{ cell.day }}</button>
              </template>
            </div>
          </div>
        </div>
        <div class="datetime-picker__times">
          <div class="datetime-picker__times-head"><span>时间</span><b>{{ modelValue.time || "--:--" }}</b></div>
          <div ref="timeList" class="datetime-picker__time-list" role="listbox" aria-label="选择时间">
            <button
              v-for="option in timeOptions"
              :key="option"
              class="menu__item"
              :class="{ 'is-selected': option === modelValue.time }"
              type="button"
              role="option"
              :aria-selected="option === modelValue.time ? 'true' : 'false'"
              @click="pickTime(option)"
            >
              {{ option }}
              <LumaIcon class="menu__check" name="check" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
