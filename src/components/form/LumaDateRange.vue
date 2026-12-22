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

function pad2(n: number) { return n < 10 ? `0${n}` : String(n); }
function isoDate(d: Date) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
function parseISO(value: string) {
  const [y, m, d] = String(value || "").split("-").map(Number);
  return new Date(y || 2025, (m || 1) - 1, d || 1);
}
function ym(d: Date) { return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月`; }

const view = ref(parseISO(props.modelValue.start || "2025-05-06"));
view.value = new Date(view.value.getFullYear(), view.value.getMonth(), 1);

const monthLabel = computed(() => ym(view.value));
const monthPrev = computed(() => ym(new Date(view.value.getFullYear(), view.value.getMonth() - 1, 1)));
const monthNext = computed(() => ym(new Date(view.value.getFullYear(), view.value.getMonth() + 1, 1)));
const cells = computed(() => {
  const y = view.value.getFullYear();
  const m = view.value.getMonth();
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const list: Array<{ key: string; day: number; iso?: string; muted?: boolean; classes?: string; pressed?: boolean; label?: string }> = [];
  for (let i = 0; i < firstDow; i++) list.push({ key: `p${i}`, day: prevDays - firstDow + i + 1, muted: true });
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = isoDate(new Date(y, m, day));
    let classes = "calendar__day";
    if (props.modelValue.start === iso) classes += " is-selected is-range-start";
    if (props.modelValue.end === iso) classes += " is-selected is-range-end";
    if (props.modelValue.start && props.modelValue.end && iso > props.modelValue.start && iso < props.modelValue.end) classes += " is-in-range";
    list.push({
      key: iso,
      day,
      iso,
      classes,
      pressed: props.modelValue.start === iso || props.modelValue.end === iso,
      label: `${m + 1} 月 ${day} 日`
    });
  }
  const total = firstDow + daysInMonth;
  const rest = (7 - (total % 7)) % 7;
  for (let i = 1; i <= rest; i++) list.push({ key: `n${i}`, day: i, muted: true });
  return list;
});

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

function syncAria() {
  root.value?.querySelectorAll<HTMLElement>("[data-range-open]").forEach((btn) => btn.setAttribute("aria-expanded", open.value ? "true" : "false"));
}
function toggleOpen() {
  open.value = !open.value;
  syncAria();
}
function close() { open.value = false; syncAria(); }
function update(value: DateRangeValue) { emit("update:modelValue", value); }
function goMonth(delta: number) {
  view.value = new Date(view.value.getFullYear(), view.value.getMonth() + delta, 1);
}
function pickPreset(preset: typeof presets.value[number]) {
  update({ start: preset.start, end: preset.end });
  view.value = new Date(preset.month.getFullYear(), preset.month.getMonth(), 1);
  close();
}
function clearRange() {
  update({ start: "", end: "" });
}
function pickDay(cell: { iso?: string; muted?: boolean }) {
  if (!cell.iso || cell.muted) return;
  const iso = cell.iso;
  const current = props.modelValue;
  if (!current.start || (current.start && current.end)) {
    update({ start: iso, end: "" });
  } else if (iso < current.start) {
    update({ start: iso, end: current.start });
    window.setTimeout(close, 160);
  } else {
    update({ start: current.start, end: iso });
    window.setTimeout(close, 160);
  }
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>("[data-range-open]")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
watch(() => props.modelValue.start, (value) => {
  if (!value) return;
  const d = parseISO(value);
  view.value = new Date(d.getFullYear(), d.getMonth(), 1);
});
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown date-range" :class="{ 'is-open': open }">
    <div class="date-range__inputs">
      <button class="select-trigger" type="button" data-range-open aria-haspopup="dialog" :aria-expanded="open ? 'true' : 'false'" :aria-label="`${ariaLabel}：开始日期`" @click="toggleOpen">
        <span class="select-trigger__lead"><LumaIcon name="calendar" /><span :class="{ 'is-placeholder': !modelValue.start }">{{ modelValue.start || "开始日期" }}</span></span>
        <LumaIcon name="chevron-down" />
      </button>
      <span class="date-range__sep">至</span>
      <button class="select-trigger" type="button" data-range-open aria-haspopup="dialog" :aria-expanded="open ? 'true' : 'false'" :aria-label="`${ariaLabel}：结束日期`" @click="toggleOpen">
        <span class="select-trigger__lead"><LumaIcon name="calendar" /><span :class="{ 'is-placeholder': !modelValue.end }">{{ modelValue.end || "结束日期" }}</span></span>
        <LumaIcon name="chevron-down" />
      </button>
    </div>
    <div v-show="open" class="menu date-range__menu" role="dialog" :aria-label="ariaLabel">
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
      <div class="calendar">
        <div class="calendar__head">
          <span>{{ monthLabel }}</span>
          <span class="calendar__nav">
            <button class="icon-btn icon-btn--sm" type="button" :aria-label="`上个月 ${monthPrev}`" @click="goMonth(-1)"><LumaIcon name="chevron-left" /></button>
            <button class="icon-btn icon-btn--sm" type="button" :aria-label="`下个月 ${monthNext}`" @click="goMonth(1)"><LumaIcon name="chevron-right" /></button>
          </span>
        </div>
        <div class="calendar__grid" role="grid">
          <span v-for="dow in ['一', '二', '三', '四', '五', '六', '日']" :key="dow" class="calendar__dow">{{ dow }}</span>
          <template v-for="cell in cells" :key="cell.key">
            <button v-if="cell.muted" class="calendar__day is-muted" type="button" disabled>{{ cell.day }}</button>
            <button v-else :class="cell.classes" type="button" :aria-pressed="cell.pressed" :aria-label="cell.label" @click="pickDay(cell)">{{ cell.day }}</button>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
