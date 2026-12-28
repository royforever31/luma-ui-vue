<script setup lang="ts">
import { computed } from "vue";
import { CALENDAR_WEEKDAYS, buildMonthCells, formatMonthLabel, parseISODate, startOfMonth, toISODate, type CalendarCell } from "@/utils/calendar";

export interface CalendarEventItem { date: string; tone?: string; label?: string; id?: string | number }

const props = withDefaults(defineProps<{
  month: Date | string;
  selected?: string;
  start?: string;
  end?: string;
  hoverDate?: string;
  min?: string;
  max?: string;
  events?: CalendarEventItem[];
  today?: string;
  maxDots?: number;
  variant?: "date" | "calendar";
}>(), { events: () => [], maxDots: 2, variant: "date" });

const emit = defineEmits<{
  pick: [cell: CalendarCell];
  hover: [iso: string];
}>();

const monthDate = computed(() => {
  if (props.month instanceof Date) return startOfMonth(props.month);
  const [y, m] = String(props.month).split("-").map(Number);
  return new Date(y || 2025, (m || 1) - 1, 1);
});
const monthLabel = computed(() => formatMonthLabel(monthDate.value));
const cells = computed(() => buildMonthCells(monthDate.value));

function eventsFor(date?: string) {
  return date ? (props.events || []).filter((event) => event.date === date) : [];
}
function rangeClasses(iso: string): Record<string, boolean> {
  const start = props.start || "";
  const end = props.end || "";
  const previewEnd = start && !end && props.hoverDate && props.hoverDate > start ? props.hoverDate : "";
  const selected = props.selected === iso || start === iso || end === iso;
  const inRange = Boolean(start && end && iso > start && iso < end);
  const preview = Boolean(previewEnd && iso > start && iso <= previewEnd);
  return {
    "is-muted": false,
    "is-disabled": Boolean((props.min && iso < props.min) || (props.max && iso > props.max)),
    "is-selected": selected,
    "is-range-start": start === iso,
    "is-range-end": end === iso,
    "is-in-range": inRange || preview,
    "is-preview": preview,
    "is-preview-end": Boolean(previewEnd && iso === previewEnd)
  };
}
function isDisabled(cell: CalendarCell) {
  return Boolean(cell.iso && ((props.min && cell.iso < props.min) || (props.max && cell.iso > props.max)));
}
function pick(cell: CalendarCell) {
  if (!cell.iso || cell.muted || isDisabled(cell)) return;
  emit("pick", cell);
}
function hover(cell: CalendarCell) {
  if (cell.iso && !cell.muted) emit("hover", cell.iso);
}
</script>

<template>
  <div
    :class="variant === 'calendar' ? 'luma-calendar tpl-calendar-grid' : 'calendar__grid'"
    role="grid"
    :aria-label="`${monthLabel} 日历`"
  >
    <span
      v-for="dow in CALENDAR_WEEKDAYS"
      :key="dow"
      :class="variant === 'calendar' ? 'tpl-calendar-dow' : 'calendar__dow'"
      role="columnheader"
    >{{ dow }}</span>
    <template v-if="variant === 'calendar'">
      <button
        v-for="cell in cells"
        :key="cell.key"
        class="tpl-calendar-cell luma-calendar__cell"
        :class="{ 'is-muted': cell.muted, 'is-today': cell.iso === today, 'is-selected': cell.iso === selected }"
        type="button"
        role="gridcell"
        :disabled="cell.muted"
        :aria-pressed="cell.iso === selected ? 'true' : 'false'"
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
    </template>
    <template v-else>
      <template v-for="cell in cells" :key="cell.key">
        <button v-if="cell.muted" class="calendar__day is-muted" type="button" disabled>{{ cell.day }}</button>
        <button
          v-else
          class="calendar__day"
        :class="cell.iso ? rangeClasses(cell.iso) : {}"
        type="button"
        :disabled="isDisabled(cell)"
        :aria-pressed="cell.iso && (selected === cell.iso || start === cell.iso || end === cell.iso) ? 'true' : 'false'"
        :aria-label="cell.iso ? `${monthDate.getFullYear()} 年 ${monthDate.getMonth() + 1} 月 ${cell.day} 日` : undefined"
        @click="pick(cell)"
          @mouseenter="hover(cell)"
        >{{ cell.day }}</button>
      </template>
    </template>
  </div>
</template>
