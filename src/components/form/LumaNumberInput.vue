<script setup lang="ts">
import { computed } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{
  modelValue: number | null;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  disabled?: boolean;
  ariaLabel?: string;
}>(), { min: -Infinity, max: Infinity, step: 1, precision: 0, disabled: false, ariaLabel: "数字输入" });
const emit = defineEmits<{ "update:modelValue": [value: number | null] }>();
const canDec = computed(() => props.disabled || (props.modelValue ?? props.min) <= props.min);
const canInc = computed(() => props.disabled || (props.modelValue ?? props.max) >= props.max);

function clamp(value: number) {
  const clamped = Math.min(props.max, Math.max(props.min, value));
  return Number(clamped.toFixed(props.precision));
}
function stepBy(delta: number) {
  if (props.disabled) return;
  const base = props.modelValue ?? 0;
  emit("update:modelValue", clamp(base + delta * props.step));
}
function onInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value;
  if (raw === "") { emit("update:modelValue", null); return; }
  const value = Number(raw);
  if (Number.isFinite(value)) emit("update:modelValue", clamp(value));
}
</script>

<template>
  <div class="luma-number-input" :class="{ 'is-disabled': disabled }">
    <button class="luma-number-input__btn" type="button" :disabled="canDec" aria-label="减少" @click="stepBy(-1)"><LumaIcon name="minus" /></button>
    <span v-if="prefix" class="luma-number-input__affix">{{ prefix }}</span>
    <input class="luma-number-input__field" type="number" :value="modelValue ?? ''" :min="Number.isFinite(min) ? min : undefined" :max="Number.isFinite(max) ? max : undefined" :step="step" :placeholder="placeholder" :disabled="disabled" :aria-label="ariaLabel" @input="onInput">
    <span v-if="suffix" class="luma-number-input__affix">{{ suffix }}</span>
    <button class="luma-number-input__btn" type="button" :disabled="canInc" aria-label="增加" @click="stepBy(1)"><LumaIcon name="plus" /></button>
  </div>
</template>
