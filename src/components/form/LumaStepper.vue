<script setup lang="ts">
import { computed } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{
  modelValue: number;
  min?: number;
  max?: number;
  step?: number;
  ariaLabel?: string;
}>(), { min: 0, max: 100, step: 1, ariaLabel: "数值" });

const emit = defineEmits<{ "update:modelValue": [value: number] }>();
const canDec = computed(() => props.modelValue > props.min);
const canInc = computed(() => props.modelValue < props.max);

function change(delta: number) {
  const next = Math.min(props.max, Math.max(props.min, props.modelValue + delta * props.step));
  emit("update:modelValue", next);
}
</script>

<template>
  <div class="stepper" role="group" :aria-label="ariaLabel">
    <button class="stepper__btn" type="button" :disabled="!canDec" aria-label="减少" @click="change(-1)">
      <LumaIcon name="minus" />
    </button>
    <span class="stepper__value" aria-live="polite">{{ modelValue }}</span>
    <button class="stepper__btn" type="button" :disabled="!canInc" aria-label="增加" @click="change(1)">
      <LumaIcon name="plus" />
    </button>
  </div>
</template>
