<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

export interface TimeRangeValue { start: string; end: string; }

const props = withDefaults(defineProps<{
  modelValue: TimeRangeValue;
  label?: string;
  from?: string;
  to?: string;
  step?: number;
}>(), { label: "开始–结束时间", from: "08:00", to: "20:00", step: 30 });

const emit = defineEmits<{ "update:modelValue": [value: TimeRangeValue] }>();
const root = ref<HTMLElement | null>(null);
const startList = ref<HTMLElement | null>(null);
const endList = ref<HTMLElement | null>(null);
const open = ref(false);
const active = ref<"start" | "end">("start");

function scrollSelected(side: "start" | "end") {
  const list = side === "start" ? startList.value : endList.value;
  const selected = list?.querySelector<HTMLElement>(".time-range__option.is-selected");
  if (!list || !selected) return;
  const box = list.getBoundingClientRect();
  const item = selected.getBoundingClientRect();
  if (item.top < box.top || item.bottom > box.bottom) {
    list.scrollTop += item.top - box.top - (box.height - item.height) / 2;
  }
}
watch(open, (value) => {
  if (!value) return;
  nextTick(() => { scrollSelected("start"); scrollSelected("end"); });
});
watch(active, (side) => { if (open.value) nextTick(() => scrollSelected(side)); });

function parseHM(value: string) {
  const [h, m] = String(value).split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}
function hm(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h < 10 ? "0" : ""}${h}:${m < 10 ? "0" : ""}${m}`;
}
const options = computed(() => {
  const list: string[] = [];
  for (let m = parseHM(props.from); m <= parseHM(props.to); m += props.step) list.push(hm(m));
  return list;
});
const duration = computed(() => {
  const diff = parseHM(props.modelValue.end) - parseHM(props.modelValue.start);
  if (!/^\d{2}:\d{2}$/.test(props.modelValue.start) || !/^\d{2}:\d{2}$/.test(props.modelValue.end)) {
    return { text: "请选择开始与结束时间", error: true };
  }
  if (diff <= 0) return { text: "结束时间需晚于开始时间", error: true };
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  let text = "时长 ";
  if (h) text += `${h} 小时 `;
  if (m) text += `${m} 分钟`;
  if (!h && !m) text += "0 分钟";
  return { text: text.trim(), error: false };
});

function openPanel(side: "start" | "end") {
  active.value = side;
  open.value = true;
}
function close() { open.value = false; }
function pick(side: "start" | "end", value: string) {
  if (side === "start") {
    emit("update:modelValue", { ...props.modelValue, start: value });
    active.value = "end";
    return;
  }
  const next = { ...props.modelValue, end: value };
  emit("update:modelValue", next);
  if (parseHM(next.end) > parseHM(next.start)) window.setTimeout(close, 160);
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>("[data-time-open]")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div class="field time-range">
    <span v-if="label" class="field__label">{{ label }}</span>
    <div ref="root" v-click-outside="close" class="dropdown time-range__dropdown" :class="{ 'is-open': open }">
      <div class="time-range__inputs" data-time-range-input @click="openPanel(active)">
        <LumaIcon class="time-range__icon" name="clock" />
        <button
          class="time-range__segment"
          :class="{ 'is-active': open && active === 'start' }"
          type="button"
          data-time-open
          aria-haspopup="listbox"
          :aria-expanded="open ? 'true' : 'false'"
          aria-label="选择开始时间"
          @click.stop="openPanel('start')"
        >{{ modelValue.start || "开始时间" }}</button>
        <span class="time-range__sep">至</span>
        <button
          class="time-range__segment"
          :class="{ 'is-active': open && active === 'end' }"
          type="button"
          data-time-open
          aria-haspopup="listbox"
          :aria-expanded="open ? 'true' : 'false'"
          aria-label="选择结束时间"
          @click.stop="openPanel('end')"
        >{{ modelValue.end || "结束时间" }}</button>
      </div>
      <div v-show="open" class="menu time-range__menu" role="dialog" aria-label="选择开始与结束时间">
        <div class="time-range__panel">
          <div class="time-range__col" :class="{ 'is-active': active === 'start' }">
            <div class="time-range__col-head"><span>开始时间</span><b>{{ modelValue.start || "--:--" }}</b></div>
            <div ref="startList" class="time-range__options" role="listbox" aria-label="开始时间">
              <button
                v-for="option in options"
                :key="`start-${option}`"
                class="menu__item time-range__option"
                :class="{ 'is-selected': option === modelValue.start }"
                type="button"
                role="option"
                :aria-selected="option === modelValue.start ? 'true' : 'false'"
                @click="pick('start', option)"
              >
                {{ option }}
                <LumaIcon class="menu__check" name="check" />
              </button>
            </div>
          </div>
          <div class="time-range__col" :class="{ 'is-active': active === 'end' }">
            <div class="time-range__col-head"><span>结束时间</span><b>{{ modelValue.end || "--:--" }}</b></div>
            <div ref="endList" class="time-range__options" role="listbox" aria-label="结束时间">
              <button
                v-for="option in options"
                :key="`end-${option}`"
                class="menu__item time-range__option"
                :class="{ 'is-selected': option === modelValue.end }"
                type="button"
                role="option"
                :aria-selected="option === modelValue.end ? 'true' : 'false'"
                @click="pick('end', option)"
              >
                {{ option }}
                <LumaIcon class="menu__check" name="check" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <span class="time-range__hint">自动计算：<b :class="{ 'is-error': duration.error, 'is-done': !duration.error }">{{ duration.text }}</b></span>
  </div>
</template>
