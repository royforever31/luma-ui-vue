<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaCalendarGrid from "../ui/LumaCalendarGrid.vue";
import { clickOutside } from "@/directives/clickOutside";
import { addMonths, formatMonthLabel, parseISODate, startOfMonth, toISODate, type CalendarCell } from "@/utils/calendar";

export interface DateRangeValue { start: string; end: string; }

const props = withDefaults(defineProps<{
  modelValue: DateRangeValue;
  ariaLabel?: string;
  referenceDate?: string;
}>(), { ariaLabel: "选择日期范围", referenceDate: "2025-05-24" });

const emit = defineEmits<{ "update:modelValue": [value: DateRangeValue] }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const hoverDate = ref("");
const alignEnd = ref(false);
const compact = ref(false);

const view = ref(startOfMonth(parseISODate(props.modelValue.start || "2025-05-06")));

const monthLabel = computed(() => formatMonthLabel(view.value));
const nextMonth = computed(() => addMonths(view.value, 1));
const nextMonthLabel = computed(() => formatMonthLabel(nextMonth.value));
const monthPrev = computed(() => formatMonthLabel(addMonths(view.value, -1)));
const monthAfterNext = computed(() => formatMonthLabel(addMonths(view.value, 2)));

const months = computed(() => [
  { key: `m-${view.value.getFullYear()}-${view.value.getMonth()}`, label: monthLabel.value, month: view.value, next: false },
  { key: `m-${nextMonth.value.getFullYear()}-${nextMonth.value.getMonth()}`, label: nextMonthLabel.value, month: nextMonth.value, next: true }
]);

const presets = computed(() => {
  const base = parseISODate(props.referenceDate, "2025-05-24");
  const end = toISODate(base);
  const start7 = new Date(base.getFullYear(), base.getMonth(), base.getDate() - 6);
  const monthStart = toISODate(new Date(base.getFullYear(), base.getMonth(), 1));
  const monthEnd = toISODate(new Date(base.getFullYear(), base.getMonth() + 1, 0));
  const prevStart = toISODate(new Date(base.getFullYear(), base.getMonth() - 1, 1));
  const prevEnd = toISODate(new Date(base.getFullYear(), base.getMonth(), 0));
  return [
    { key: "7", label: "近 7 天", start: toISODate(start7), end, month: start7 },
    { key: "month", label: "本月", start: monthStart, end: monthEnd, month: new Date(base.getFullYear(), base.getMonth(), 1) },
    { key: "prev", label: "上月", start: prevStart, end: prevEnd, month: new Date(base.getFullYear(), base.getMonth() - 1, 1) }
  ];
});
const activePreset = computed(() => presets.value.find((p) => p.start === props.modelValue.start && p.end === props.modelValue.end)?.key || "");

const rangeDays = computed(() => {
  const { start, end } = props.modelValue;
  if (!start || !end) return 0;
  const diff = parseISODate(end).getTime() - parseISODate(start).getTime();
  return diff >= 0 ? Math.round(diff / 86400000) + 1 : 0;
});
const rangeSummary = computed(() => {
  const { start, end } = props.modelValue;
  if (!start) return "请选择开始日期";
  if (!end) return `起 ${start} · 请选择结束日期`;
  return `已选 ${start} 至 ${end}${rangeDays.value ? ` · 共 ${rangeDays.value} 天` : ""}`;
});

function syncAria() {
  root.value?.querySelectorAll<HTMLElement>("[data-range-open]").forEach((btn) => btn.setAttribute("aria-expanded", open.value ? "true" : "false"));
}
function updatePosition() {
  const el = root.value;
  const rect = el?.getBoundingClientRect();
  if (!el || !rect) return;
  const TWO_MONTHS = 568;
  const SINGLE_MONTH = 276;
  const host = el.closest<HTMLElement>(".browser__viewport, .tpl-viewport, .app-content");
  const hostRect = host?.getBoundingClientRect();
  const boundsLeft = Math.max(12, hostRect ? hostRect.left + 6 : 12);
  const boundsRight = Math.min(window.innerWidth - 12, hostRect ? hostRect.right - 6 : window.innerWidth - 12);
  const available = Math.max(0, boundsRight - boundsLeft);
  if (available < TWO_MONTHS + 8) {
    compact.value = true;
    alignEnd.value = rect.left + SINGLE_MONTH > boundsRight;
    return;
  }
  compact.value = false;
  if (rect.left + TWO_MONTHS <= boundsRight) {
    alignEnd.value = false;
  } else if (rect.right - TWO_MONTHS >= boundsLeft) {
    alignEnd.value = true;
  } else {
    compact.value = true;
    alignEnd.value = rect.left + SINGLE_MONTH > boundsRight;
  }
}
function visibleContains(iso: string) {
  const d = parseISODate(iso);
  const start = view.value;
  const end = addMonths(view.value, 2);
  return d >= start && d < end;
}
function ensureVisible(iso: string) {
  if (!iso || visibleContains(iso)) return;
  view.value = startOfMonth(parseISODate(iso));
}
function toggleOpen() {
  open.value = !open.value;
  if (open.value) {
    hoverDate.value = "";
    ensureVisible(props.modelValue.start);
    updatePosition();
  }
  syncAria();
}
function close() { open.value = false; hoverDate.value = ""; syncAria(); }
function update(value: DateRangeValue) { emit("update:modelValue", value); }
function goMonth(delta: number) {
  view.value = addMonths(view.value, delta);
  hoverDate.value = "";
}
function pickPreset(preset: typeof presets.value[number]) {
  update({ start: preset.start, end: preset.end });
  view.value = new Date(preset.month.getFullYear(), preset.month.getMonth(), 1);
  close();
}
function clearRange() {
  update({ start: "", end: "" });
  hoverDate.value = "";
}
function pickDay(cell: CalendarCell) {
  if (!cell.iso) return;
  const iso = cell.iso;
  const current = props.modelValue;
  if (!current.start || (current.start && current.end)) {
    update({ start: iso, end: "" });
    hoverDate.value = "";
  } else if (iso < current.start) {
    update({ start: iso, end: current.start });
    window.setTimeout(close, 160);
  } else {
    update({ start: current.start, end: iso });
    window.setTimeout(close, 160);
  }
}
function onDayHover(iso: string) {
  const current = props.modelValue;
  hoverDate.value = current.start && !current.end ? iso : "";
}
function onDayLeave() {
  if (props.modelValue.start && !props.modelValue.end) hoverDate.value = "";
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>("[data-range-open]")?.focus();
  }
}
onMounted(() => {
  document.addEventListener("keydown", onKeydown);
  window.addEventListener("resize", updatePosition);
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  window.removeEventListener("resize", updatePosition);
});
watch(() => props.modelValue.start, (value) => {
  if (!value) return;
  if (open.value) ensureVisible(value);
  else view.value = startOfMonth(parseISODate(value));
});
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown date-range luma-date-range" :class="{ 'is-open': open, 'is-end': alignEnd, 'is-compact': compact }">
    <div class="date-range__inputs" data-date-range-input @click="toggleOpen">
      <LumaIcon class="date-range__icon" name="calendar" />
      <button class="date-range__segment" type="button" data-range-open aria-haspopup="dialog" :aria-expanded="open ? 'true' : 'false'" :aria-label="`${ariaLabel}：开始日期`">
        <span :class="{ 'is-placeholder': !modelValue.start }">{{ modelValue.start || "开始日期" }}</span>
      </button>
      <span class="date-range__sep">至</span>
      <button class="date-range__segment" type="button" data-range-open aria-haspopup="dialog" :aria-expanded="open ? 'true' : 'false'" :aria-label="`${ariaLabel}：结束日期`">
        <span :class="{ 'is-placeholder': !modelValue.end }">{{ modelValue.end || "结束日期" }}</span>
      </button>
    </div>
    <div v-show="open" class="menu date-range__menu" role="dialog" :aria-label="ariaLabel" @mouseleave="onDayLeave">
      <div class="date-range__presets">
        <button
          v-for="preset in presets"
          :key="preset.key"
          class="chip"
          :class="{ 'is-active': activePreset === preset.key }"
          type="button"
          :aria-pressed="activePreset === preset.key ? 'true' : 'false'"
          @click="pickPreset(preset)"
        >{{ preset.label }}</button>
        <button class="chip" type="button" @click="clearRange">清除</button>
      </div>
      <div class="date-range__head">
        <button class="icon-btn icon-btn--sm" type="button" :aria-label="`上个月 ${monthPrev}`" @click="goMonth(-1)"><LumaIcon name="chevron-left" /></button>
        <span class="date-range__title">{{ monthLabel }}</span>
        <span class="date-range__title date-range__title--next">{{ nextMonthLabel }}</span>
        <button class="icon-btn icon-btn--sm" type="button" :aria-label="`下个月 ${monthAfterNext}`" @click="goMonth(1)"><LumaIcon name="chevron-right" /></button>
      </div>
      <div class="date-range__months">
        <div
          v-for="month in months"
          :key="month.key"
          class="date-range__month"
          :class="{ 'date-range__month--next': month.next }"
          :aria-label="month.label"
        >
          <LumaCalendarGrid
            :month="month.month"
            :start="modelValue.start"
            :end="modelValue.end"
            :hover-date="hoverDate"
            @pick="pickDay"
            @hover="onDayHover"
          />
        </div>
      </div>
      <div class="date-range__foot">
        <span class="date-range__summary"><i aria-hidden="true"></i>{{ rangeSummary }}</span>
        <span class="date-range__fa">
          <button class="date-range__btn" type="button" @click="clearRange">清除</button>
          <button class="date-range__btn date-range__btn--primary" type="button" @click="close">完成</button>
        </span>
      </div>
    </div>
  </div>
</template>
