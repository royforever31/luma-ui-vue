<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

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

function pad2(n: number) { return n < 10 ? `0${n}` : String(n); }
function isoDate(d: Date) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
function parseISO(value: string) {
  const [y, m, d] = String(value || "").split("-").map(Number);
  return new Date(y || 2025, (m || 1) - 1, d || 1);
}
function ym(d: Date) { return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月`; }
function monthStart(d: Date) { return new Date(d.getFullYear(), d.getMonth(), 1); }

const view = ref(moduleView());
function moduleView() { const d = parseISO(props.modelValue.start || "2025-05-06"); return new Date(d.getFullYear(), d.getMonth(), 1); }

const monthLabel = computed(() => ym(view.value));
const nextMonth = computed(() => new Date(view.value.getFullYear(), view.value.getMonth() + 1, 1));
const nextMonthLabel = computed(() => ym(nextMonth.value));
const monthPrev = computed(() => ym(new Date(view.value.getFullYear(), view.value.getMonth() - 1, 1)));
const monthAfterNext = computed(() => ym(new Date(view.value.getFullYear(), view.value.getMonth() + 2, 1)));

type CalendarCell = { key: string; day: number; iso?: string; muted?: boolean; classes?: string; pressed?: boolean; label?: string };

function buildCells(month: Date): CalendarCell[] {
  const y = month.getFullYear();
  const m = month.getMonth();
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const start = props.modelValue.start;
  const end = props.modelValue.end;
  const previewEnd = start && !end && hoverDate.value && hoverDate.value > start ? hoverDate.value : "";
  const list: CalendarCell[] = [];
  for (let i = 0; i < firstDow; i++) list.push({ key: `${y}-${m}-p${i}`, day: prevDays - firstDow + i + 1, muted: true });
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = isoDate(new Date(y, m, day));
    let classes = "calendar__day";
    if (start === iso) classes += " is-selected is-range-start";
    if (end === iso) classes += " is-selected is-range-end";
    if (start && end && iso > start && iso < end) classes += " is-in-range";
    if (previewEnd && iso > start && iso <= previewEnd) classes += " is-in-range is-preview";
    if (previewEnd && iso === previewEnd) classes += " is-preview-end";
    list.push({
      key: iso,
      day,
      iso,
      classes,
      pressed: start === iso || end === iso,
      label: `${y} 年 ${m + 1} 月 ${day} 日`
    });
  }
  const total = firstDow + daysInMonth;
  const rest = (7 - (total % 7)) % 7;
  for (let i = 1; i <= rest; i++) list.push({ key: `${y}-${m}-n${i}`, day: i, muted: true });
  return list;
}

const months = computed(() => [
  { key: `m-${view.value.getFullYear()}-${view.value.getMonth()}`, label: monthLabel.value, cells: buildCells(view.value), next: false },
  { key: `m-${nextMonth.value.getFullYear()}-${nextMonth.value.getMonth()}`, label: nextMonthLabel.value, cells: buildCells(nextMonth.value), next: true }
]);

const presets = computed(() => {
  const base = parseISO(props.referenceDate);
  const end = isoDate(base);
  const start7 = new Date(base.getFullYear(), base.getMonth(), base.getDate() - 6);
  const monthStart = isoDate(new Date(base.getFullYear(), base.getMonth(), 1));
  const monthEnd = isoDate(new Date(base.getFullYear(), base.getMonth() + 1, 0));
  const prevStart = isoDate(new Date(base.getFullYear(), base.getMonth() - 1, 1));
  const prevEnd = isoDate(new Date(base.getFullYear(), base.getMonth(), 0));
  return [
    { key: "7", label: "近 7 天", start: isoDate(start7), end, month: start7 },
    { key: "month", label: "本月", start: monthStart, end: monthEnd, month: new Date(base.getFullYear(), base.getMonth(), 1) },
    { key: "prev", label: "上月", start: prevStart, end: prevEnd, month: new Date(base.getFullYear(), base.getMonth() - 1, 1) }
  ];
});
const activePreset = computed(() => presets.value.find((p) => p.start === props.modelValue.start && p.end === props.modelValue.end)?.key || "");

const rangeDays = computed(() => {
  const { start, end } = props.modelValue;
  if (!start || !end) return 0;
  const diff = parseISO(end).getTime() - parseISO(start).getTime();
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
  const d = parseISO(iso);
  const start = view.value;
  const end = nextMonth.value;
  return d >= start && d < new Date(end.getFullYear(), end.getMonth() + 1, 1);
}
function ensureVisible(iso: string) {
  if (!iso || visibleContains(iso)) return;
  const d = parseISO(iso);
  view.value = monthStart(d);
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
  view.value = new Date(view.value.getFullYear(), view.value.getMonth() + delta, 1);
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
  if (!cell.iso || cell.muted) return;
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
function onDayEnter(cell: CalendarCell) {
  if (!cell.iso || cell.muted) return;
  const current = props.modelValue;
  hoverDate.value = current.start && !current.end ? cell.iso : "";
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
  else view.value = monthStart(parseISO(value));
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
        >
          <div class="calendar__grid" role="grid" :aria-label="month.label">
            <span v-for="dow in ['一', '二', '三', '四', '五', '六', '日']" :key="dow" class="calendar__dow">{{ dow }}</span>
            <template v-for="cell in month.cells" :key="cell.key">
              <button v-if="cell.muted" class="calendar__day is-muted" type="button" disabled>{{ cell.day }}</button>
              <button
                v-else
                :class="cell.classes"
                type="button"
                :aria-pressed="cell.pressed"
                :aria-label="cell.label"
                @click="pickDay(cell)"
                @mouseenter="onDayEnter(cell)"
              >{{ cell.day }}</button>
            </template>
          </div>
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
