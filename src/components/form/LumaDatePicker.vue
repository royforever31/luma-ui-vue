<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";
import LumaCalendarGrid from "../ui/LumaCalendarGrid.vue";
import { formatMonthLabel, parseISODate, startOfMonth, type CalendarCell } from "@/utils/calendar";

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

const view = ref(startOfMonth(parseISODate(props.modelValue || "2025-05-20")));
const monthLabel = computed(() => formatMonthLabel(view.value));

function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function openPicker() { open.value = true; }
defineExpose({ openPicker });
function move(delta: number) { view.value = new Date(view.value.getFullYear(), view.value.getMonth() + delta, 1); }
function pick(cell: CalendarCell) {
  if (!cell.iso) return;
  emit("update:modelValue", cell.iso);
  close();
}
function clear() { emit("update:modelValue", ""); close(); }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) { event.stopPropagation(); close(); root.value?.querySelector<HTMLElement>(".select-trigger")?.focus(); }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
watch(() => props.modelValue, (value) => { if (!value) return; view.value = startOfMonth(parseISODate(value)); });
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
        <LumaCalendarGrid :month="view" :selected="modelValue" :min="min" :max="max" @pick="pick" />
      </div>
      <div v-if="clearable" class="date-picker__foot"><button class="btn btn--ghost btn--sm" type="button" @click="clear">清除日期</button></div>
    </div>
  </div>
</template>
