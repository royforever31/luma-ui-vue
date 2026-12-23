<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaDatePicker from "./LumaDatePicker.vue";
import LumaTimePicker from "./LumaTimePicker.vue";

export interface DateTimeValue { date: string; time: string; }
const props = withDefaults(defineProps<{ modelValue: DateTimeValue; ariaLabel?: string }>(), { ariaLabel: "日期时间" });
const emit = defineEmits<{ "update:modelValue": [value: DateTimeValue] }>();
const dateRef = ref<InstanceType<typeof LumaDatePicker> | null>(null);

function onSurfaceClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null;
  if (target?.closest(".dropdown")) return;
  dateRef.value?.openPicker();
}
</script>

<template>
  <div class="luma-datetime-picker">
    <div class="datetime-picker__inputs" @click="onSurfaceClick">
      <LumaIcon class="datetime-picker__icon" name="calendar" />
      <LumaDatePicker
        ref="dateRef"
        bare
        class="datetime-picker__date"
        :model-value="modelValue.date"
        :aria-label="`${ariaLabel}日期`"
        @update:model-value="emit('update:modelValue', { ...modelValue, date: $event })"
      />
      <span class="datetime-picker__divider" aria-hidden="true"></span>
      <LumaTimePicker
        bare
        class="datetime-picker__time"
        :model-value="modelValue.time"
        :aria-label="`${ariaLabel}时间`"
        @update:model-value="emit('update:modelValue', { ...modelValue, time: $event })"
      />
    </div>
  </div>
</template>
