<script setup lang="ts">
import LumaCalendarGrid from "./LumaCalendarGrid.vue";
import type { CalendarCell } from "@/utils/calendar";

export interface CalendarEventItem { date: string; tone?: string; label?: string; id?: string | number }
const props = withDefaults(defineProps<{
  modelValue?: string;
  month: string;
  events?: CalendarEventItem[];
  today?: string;
  maxDots?: number;
}>(), { events: () => [], maxDots: 2 });
const emit = defineEmits<{ "update:modelValue": [date: string] }>();

function pick(cell: CalendarCell) {
  if (cell.iso) emit("update:modelValue", cell.iso);
}
</script>

<template>
  <LumaCalendarGrid
    variant="calendar"
    :month="props.month"
    :selected="props.modelValue"
    :events="props.events"
    :today="props.today"
    :max-dots="props.maxDots"
    @pick="pick"
  />
</template>
