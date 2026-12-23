<script setup lang="ts">
import { computed } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaTimePicker from "./LumaTimePicker.vue";

export interface TimeRangeValue { start: string; end: string; }

const props = withDefaults(defineProps<{
  modelValue: TimeRangeValue;
  label?: string;
}>(), { label: "开始–结束时间" });

const emit = defineEmits<{ "update:modelValue": [value: TimeRangeValue] }>();

function parseHM(value: string) {
  const [h, m] = String(value).split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}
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
</script>

<template>
  <div class="field time-range">
    <span v-if="label" class="field__label">{{ label }}</span>
    <div class="time-range__inputs">
      <LumaIcon class="time-range__icon" name="clock" />
      <LumaTimePicker bare class="time-range__picker" :model-value="modelValue.start" aria-label="选择开始时间" @update:model-value="emit('update:modelValue', { ...modelValue, start: $event })" />
      <span class="time-range__sep">至</span>
      <LumaTimePicker bare class="time-range__picker time-range__picker--end" :model-value="modelValue.end" aria-label="选择结束时间" @update:model-value="emit('update:modelValue', { ...modelValue, end: $event })" />
    </div>
    <span class="time-range__hint">自动计算：<b :class="{ 'is-error': duration.error, 'is-done': !duration.error }">{{ duration.text }}</b></span>
  </div>
</template>
