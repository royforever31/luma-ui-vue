<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";
import LumaCalendarGrid from "../ui/LumaCalendarGrid.vue";
import { formatMonthLabel, parseISODate, startOfMonth, type CalendarCell } from "@/utils/calendar";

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

const view = ref(startOfMonth(parseISODate(props.modelValue.date || "2025-05-20")));
const monthLabel = computed(() => formatMonthLabel(view.value));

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
function pickDay(cell: CalendarCell) {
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
  view.value = startOfMonth(parseISODate(value));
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
            <LumaCalendarGrid :month="view" :selected="modelValue.date" @pick="pickDay" />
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
