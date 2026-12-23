<script setup lang="ts">
import { computed } from "vue";

export interface CalendarEventItem { date: string; tone?: string; label?: string; id?: string | number }
const props = withDefaults(defineProps<{
  modelValue?: string;
  month: string;
  events?: CalendarEventItem[];
  today?: string;
  maxDots?: number;
}>(), { events: () => [], maxDots: 2 });
const emit = defineEmits<{ "update:modelValue": [date: string] }>();
const weekdays = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
function pad2(n: number) { return n < 10 ? `0${n}` : String(n); }
function iso(y: number, m: number, d: number) { return `${y}-${pad2(m + 1)}-${pad2(d)}`; }
const cells = computed(() => {
  const [y, m0] = props.month.split("-").map(Number);
  const m = (m0 || 1) - 1;
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const list: Array<{ key: string; day: number; iso?: string; muted?: boolean }> = [];
  for (let i = 0; i < firstDow; i++) list.push({ key: `p${i}`, day: prevDays - firstDow + i + 1, muted: true });
  for (let d = 1; d <= days; d++) { const date = iso(y, m, d); list.push({ key: date, day: d, iso: date }); }
  const rest = (7 - ((firstDow + days) % 7)) % 7;
  for (let i = 1; i <= rest; i++) list.push({ key: `n${i}`, day: i, muted: true });
  return list;
});
function eventsFor(date?: string) {
  return date ? props.events.filter((event) => event.date === date) : [];
}
function pick(cell: { iso?: string; muted?: boolean }) {
  if (cell.iso && !cell.muted) emit("update:modelValue", cell.iso);
}
</script>

<template>
  <div class="luma-calendar tpl-calendar-grid" role="grid" :aria-label="`${month} 日历`">
    <span v-for="dow in weekdays" :key="dow" class="tpl-calendar-dow" role="columnheader">{{ dow }}</span>
    <button
      v-for="cell in cells"
      :key="cell.key"
      class="tpl-calendar-cell luma-calendar__cell"
      :class="{ 'is-muted': cell.muted, 'is-today': cell.iso === today, 'is-selected': cell.iso === modelValue }"
      type="button"
      role="gridcell"
      :disabled="cell.muted"
      :aria-pressed="cell.iso === modelValue ? 'true' : 'false'"
      :aria-label="cell.iso || undefined"
      @click="pick(cell)"
    >
      <span class="tpl-calendar-day">{{ cell.day }}</span>
      <span v-if="cell.iso && eventsFor(cell.iso).length" class="tpl-calendar-events">
        <i v-for="event in eventsFor(cell.iso).slice(0, maxDots)" :key="event.id ?? event.date + (event.label || '')" :data-tone="event.tone || 'brand'"></i>
        <em v-if="eventsFor(cell.iso).length > maxDots">+{{ eventsFor(cell.iso).length - maxDots }}</em>
      </span>
      <span v-if="cell.iso && eventsFor(cell.iso).length" class="tpl-calendar-mobile-dot" :data-tone="eventsFor(cell.iso)[0].tone || 'brand'"></span>
    </button>
  </div>
</template>
