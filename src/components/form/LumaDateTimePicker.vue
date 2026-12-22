<script setup lang="ts">
import LumaDatePicker from "./LumaDatePicker.vue";
import LumaTimePicker from "./LumaTimePicker.vue";

export interface DateTimeValue { date: string; time: string; }
withDefaults(defineProps<{ modelValue: DateTimeValue; ariaLabel?: string }>(), { ariaLabel: "日期时间" });
const emit = defineEmits<{ "update:modelValue": [value: DateTimeValue] }>();
</script>

<template>
  <div class="luma-datetime-picker">
    <LumaDatePicker :model-value="modelValue.date" :aria-label="`${ariaLabel}日期`" @update:model-value="emit('update:modelValue', { ...modelValue, date: $event })" />
    <LumaTimePicker :model-value="modelValue.time" :aria-label="`${ariaLabel}时间`" @update:model-value="emit('update:modelValue', { ...modelValue, time: $event })" />
  </div>
</template>
