<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { clickOutside } from "@/directives/clickOutside";
import { formatMonthLabel, startOfMonth, type CalendarCell } from "@/utils/calendar";
import {
  formatDateTimeSeconds,
  parseDateTimeSeconds,
  toDateISO,
  toTimeText,
  type DateTimeSecondsParts
} from "@/utils/datetime";
import LumaButton from "../ui/LumaButton.vue";
import LumaCalendarGrid from "../ui/LumaCalendarGrid.vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaIconButton from "../ui/LumaIconButton.vue";

type TimeUnit = "hour" | "minute" | "second";

interface TimeColumn {
  ariaLabel: string;
  label: string;
  options: number[];
  unit: TimeUnit;
  value: number;
}

const props = withDefaults(
  defineProps<{
    ariaLabel?: string;
    modelValue?: string;
    min?: string;
    max?: string;
    clearable?: boolean;
  }>(),
  {
    ariaLabel: "选择日期时间",
    modelValue: "",
    min: "",
    max: "",
    clearable: true
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  confirm: [value: string];
  clear: [];
}>();

const hours = Array.from({ length: 24 }, (_, index) => index);
const minutes = Array.from({ length: 60 }, (_, index) => index);
const seconds = Array.from({ length: 60 }, (_, index) => index);

const root = ref<HTMLElement | null>(null);
const open = ref(false);
const panelAbove = ref(false);

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

function nowParts(): DateTimeSecondsParts {
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
    hour: now.getHours(),
    minute: now.getMinutes(),
    second: now.getSeconds()
  };
}

function parseBound(
  raw: string | undefined,
  edge: "min" | "max"
): DateTimeSecondsParts | null {
  const text = String(raw ?? "").trim();
  if (!text) return null;
  const parts = parseDateTimeSeconds(text);
  if (!parts) return null;
  if (edge === "max" && !/[ T]\d{1,2}:\d{1,2}/.test(text)) {
    return { ...parts, hour: 23, minute: 59, second: 59 };
  }
  return parts;
}

const minParts = computed(() => parseBound(props.min, "min"));
const maxParts = computed(() => parseBound(props.max, "max"));
const minDate = computed(() =>
  minParts.value ? toDateISO(minParts.value) : ""
);
const maxDate = computed(() =>
  maxParts.value ? toDateISO(maxParts.value) : ""
);

function clampParts(value: DateTimeSecondsParts): DateTimeSecondsParts {
  let result = value;
  const min = minParts.value;
  const max = maxParts.value;
  if (min && formatDateTimeSeconds(result) < formatDateTimeSeconds(min)) {
    result = { ...min };
  }
  if (max && formatDateTimeSeconds(result) > formatDateTimeSeconds(max)) {
    result = { ...max };
  }
  return result;
}

const parsedValue = computed(() => parseDateTimeSeconds(props.modelValue));
const parts = computed<DateTimeSecondsParts>(() =>
  parsedValue.value ? { ...parsedValue.value } : clampParts(nowParts())
);
const isInvalid = computed(() => {
  if (!String(props.modelValue ?? "").trim()) return false;
  if (!parsedValue.value) return true;
  const value = formatDateTimeSeconds(parsedValue.value);
  const min = minParts.value;
  const max = maxParts.value;
  return Boolean(
    (min && value < formatDateTimeSeconds(min)) ||
      (max && value > formatDateTimeSeconds(max))
  );
});
const dateText = computed(() => toDateISO(parts.value));
const timeText = computed(() => toTimeText(parts.value));
const viewMonth = ref(startOfMonth(new Date(parts.value.year, parts.value.month - 1, 1)));
const monthLabel = computed(() => formatMonthLabel(viewMonth.value));
const timeColumns = computed<TimeColumn[]>(() => [
  { unit: "hour", label: "时", ariaLabel: "小时", options: hours, value: parts.value.hour },
  { unit: "minute", label: "分", ariaLabel: "分钟", options: minutes, value: parts.value.minute },
  { unit: "second", label: "秒", ariaLabel: "秒", options: seconds, value: parts.value.second }
]);

function isUnitDisabled(unit: TimeUnit, value: number): boolean {
  const current = parts.value;
  const iso = dateText.value;
  const min = minParts.value;
  const max = maxParts.value;
  if (min && iso === toDateISO(min)) {
    if (unit === "hour" && value < min.hour) return true;
    if (unit === "minute" && current.hour === min.hour && value < min.minute) {
      return true;
    }
    if (
      unit === "second" &&
      current.hour === min.hour &&
      current.minute === min.minute &&
      value < min.second
    ) {
      return true;
    }
  }
  if (max && iso === toDateISO(max)) {
    if (unit === "hour" && value > max.hour) return true;
    if (unit === "minute" && current.hour === max.hour && value > max.minute) {
      return true;
    }
    if (
      unit === "second" &&
      current.hour === max.hour &&
      current.minute === max.minute &&
      value > max.second
    ) {
      return true;
    }
  }
  return false;
}

function scrollList(list: HTMLElement) {
  const selected = list.querySelector<HTMLElement>(".is-selected");
  if (!selected) return;
  const listRect = list.getBoundingClientRect();
  const selectedRect = selected.getBoundingClientRect();
  const selectedTop = selectedRect.top - listRect.top + list.scrollTop;
  list.scrollTop = Math.max(
    0,
    selectedTop - list.clientHeight / 2 + selectedRect.height / 2
  );
}

function scrollSelectedTime() {
  root.value
    ?.querySelectorAll<HTMLElement>(".luma-dt-time-col__list")
    .forEach(scrollList);
}

function positionPanel() {
  const triggerEl = root.value?.querySelector<HTMLElement>(".luma-dt-trigger");
  const panelEl = root.value?.querySelector<HTMLElement>(
    ".luma-dt-panel"
  );
  if (!triggerEl || !panelEl) return;
  const triggerRect = triggerEl.getBoundingClientRect();
  const spaceBelow = window.innerHeight - triggerRect.bottom;
  const spaceAbove = triggerRect.top;
  panelAbove.value =
    spaceBelow < panelEl.offsetHeight + 16 && spaceAbove > spaceBelow;
}

function openPanel() {
  viewMonth.value = startOfMonth(
    new Date(parts.value.year, parts.value.month - 1, 1)
  );
  open.value = true;
  void nextTick(() => {
    positionPanel();
    scrollSelectedTime();
  });
}

function closePanel() {
  open.value = false;
  panelAbove.value = false;
}

function focusTrigger() {
  root.value?.querySelector<HTMLElement>(".luma-dt-trigger")?.focus();
}

function togglePanel() {
  if (open.value) {
    closePanel();
    return;
  }
  openPanel();
}

function changeMonth(delta: number) {
  viewMonth.value = new Date(
    viewMonth.value.getFullYear(),
    viewMonth.value.getMonth() + delta,
    1
  );
}

function emitParts(overrides: Partial<DateTimeSecondsParts> = {}) {
  const next = clampParts({ ...parts.value, ...overrides });
  emit("update:modelValue", formatDateTimeSeconds(next));
}

function pickDate(cell: CalendarCell) {
  if (cell.muted || !cell.iso) return;
  const [year, month, day] = cell.iso.split("-").map(Number);
  if (!year || !month || !day) return;
  emitParts({ year, month, day });
}

function pickUnit(unit: TimeUnit, value: number) {
  emitParts({ [unit]: value } as Partial<DateTimeSecondsParts>);
  void nextTick(scrollSelectedTime);
}

function applyNow() {
  emitParts(nowParts());
  void nextTick(scrollSelectedTime);
}

function applyTodayAt(hour: number, minute: number, second: number) {
  const now = nowParts();
  emitParts({ ...now, hour, minute, second });
  void nextTick(scrollSelectedTime);
}

function applyTomorrowAt(hour: number, minute: number, second: number) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  emitParts({
    year: tomorrow.getFullYear(),
    month: tomorrow.getMonth() + 1,
    day: tomorrow.getDate(),
    hour,
    minute,
    second
  });
  void nextTick(scrollSelectedTime);
}

function confirmPanel() {
  emit("confirm", formatDateTimeSeconds(parts.value));
  closePanel();
  focusTrigger();
}

function clearPanel() {
  emit("update:modelValue", "");
  emit("clear");
  closePanel();
  focusTrigger();
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key !== "Escape" || !open.value) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  closePanel();
  focusTrigger();
}

function handleResize() {
  if (open.value) positionPanel();
}

watch(
  () => `${parts.value.year}-${parts.value.month}`,
  () => {
    viewMonth.value = startOfMonth(
      new Date(parts.value.year, parts.value.month - 1, 1)
    );
  }
);
watch(
  () => props.modelValue,
  () => {
    if (open.value) void nextTick(scrollSelectedTime);
  }
);

onMounted(() => {
  document.addEventListener("keydown", handleKeydown, true);
  window.addEventListener("resize", handleResize);
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleKeydown, true);
  window.removeEventListener("resize", handleResize);
});

defineExpose({ open: openPanel, close: closePanel, clear: clearPanel });
</script>

<template>
  <div
    ref="root"
    v-click-outside="closePanel"
    class="dropdown luma-datetime-seconds"
    :class="{ 'is-open': open }"
  >
    <LumaButton
      block
      class="luma-dt-trigger"
      variant="outline"
      aria-haspopup="dialog"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-label="ariaLabel"
      :aria-invalid="isInvalid ? 'true' : undefined"
      @click="togglePanel"
    >
      <LumaIcon class="luma-dt-trigger__icon" name="calendar" />
      <span class="luma-dt-trigger__date">{{ dateText }}</span>
      <span aria-hidden="true" class="luma-dt-trigger__divider"></span>
      <span class="luma-dt-trigger__time">{{ timeText }}</span>
      <LumaIcon class="luma-dt-trigger__chevron" name="chevron-down" />
    </LumaButton>

    <div
      v-show="open"
      :aria-label="ariaLabel"
      class="menu luma-dt-panel"
      :class="{ 'is-above': panelAbove }"
      role="dialog"
    >
      <div class="luma-dt-panel__head">
        <span class="luma-dt-panel__title">安排时间</span>
        <div class="luma-dt-panel__quick">
          <LumaButton variant="ghost" class="luma-dt-quick" @click="applyNow">此刻</LumaButton>
          <LumaButton variant="ghost" class="luma-dt-quick" @click="applyTodayAt(18, 0, 0)">今天 18:00:00</LumaButton>
          <LumaButton variant="ghost" class="luma-dt-quick" @click="applyTomorrowAt(9, 0, 0)">明天 09:00:00</LumaButton>
        </div>
      </div>

      <div class="luma-dt-panel__body">
        <div class="luma-dt-calendar">
          <div class="calendar__head">
            <LumaIconButton
              class="luma-dt-calendar__nav"
              icon="chevron-left"
              label="上个月"
              @click="changeMonth(-1)"
            />
            <b class="luma-dt-calendar__label">{{ monthLabel }}</b>
            <LumaIconButton
              class="luma-dt-calendar__nav"
              icon="chevron-right"
              label="下个月"
              @click="changeMonth(1)"
            />
          </div>
          <LumaCalendarGrid
            :month="viewMonth"
            :selected="dateText"
            :min="minDate || undefined"
            :max="maxDate || undefined"
            @pick="pickDate"
          />
        </div>

        <div class="luma-dt-times">
          <div v-for="column in timeColumns" :key="column.unit" class="luma-dt-time-col">
            <div class="luma-dt-time-col__head">
              <span>{{ column.label }}</span>
              <b>{{ pad2(column.value) }}</b>
            </div>
            <div :aria-label="column.ariaLabel" class="luma-dt-time-col__list" role="listbox">
              <LumaButton
                v-for="option in column.options"
                :key="option"
                variant="ghost"
                class="menu__item luma-dt-time__option"
                :class="{ 'is-selected': option === column.value }"
                :disabled="isUnitDisabled(column.unit, option)"
                role="option"
                :aria-label="`${column.label} ${pad2(option)}`"
                :aria-selected="option === column.value ? 'true' : 'false'"
                @click="pickUnit(column.unit, option)"
              >
                {{ pad2(option) }}
                <LumaIcon class="menu__check" name="check" />
              </LumaButton>
            </div>
          </div>
        </div>
      </div>

      <div class="luma-dt-panel__foot">
        <span class="luma-dt-panel__value">{{ dateText }} {{ timeText }}</span>
        <span class="luma-dt-panel__actions">
          <LumaButton
            v-if="clearable"
            variant="ghost"
            class="luma-dt-clear"
            @click="clearPanel"
          >清空</LumaButton>
          <LumaButton variant="primary" class="luma-dt-done" @click="confirmPanel">完成</LumaButton>
        </span>
      </div>
    </div>
  </div>
</template>
