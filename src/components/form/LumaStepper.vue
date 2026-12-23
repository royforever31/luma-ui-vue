<script setup lang="ts">
import { computed, ref, watch } from "vue";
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
const draft = ref(String(props.modelValue));

watch(() => props.modelValue, (value) => { draft.value = String(value); });

function normalize(value: number) {
  const clamped = Math.min(props.max, Math.max(props.min, value));
  return Number(clamped.toFixed(4));
}
function change(delta: number) {
  emit("update:modelValue", normalize(props.modelValue + delta * props.step));
}
function onFocus(event: FocusEvent) {
  (event.target as HTMLInputElement).select();
}
function onInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const allowNegative = props.min < 0;
  const allowDecimal = !Number.isInteger(props.step) || !Number.isInteger(props.min) || !Number.isInteger(props.max);
  let cleaned = target.value.replace(/[^\d.-]/g, "");
  if (!allowNegative) cleaned = cleaned.replace(/-/g, "");
  else cleaned = cleaned.replace(/(?!^)-/g, "");
  if (!allowDecimal) cleaned = cleaned.replace(/\./g, "");
  else {
    const dot = cleaned.indexOf(".");
    if (dot !== -1) cleaned = cleaned.slice(0, dot + 1) + cleaned.slice(dot + 1).replace(/\./g, "");
  }
  draft.value = cleaned;
  target.value = cleaned;
}
function commit() {
  const raw = draft.value.trim();
  if (raw === "" || raw === "-" || raw === "." || raw === "-." || !Number.isFinite(Number(raw))) {
    draft.value = String(props.modelValue);
    return;
  }
  const next = normalize(Number(raw));
  draft.value = String(next);
  if (next !== props.modelValue) emit("update:modelValue", next);
}
function onKeydown(event: KeyboardEvent) {
  const target = event.target as HTMLInputElement;
  if (event.key === "Enter") {
    event.preventDefault();
    commit();
    target.select();
  } else if (event.key === "Escape") {
    draft.value = String(props.modelValue);
    target.blur();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    change(1);
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    change(-1);
  }
}
</script>

<template>
  <div class="stepper" :class="{ 'is-disabled': false }" role="group" :aria-label="ariaLabel">
    <button class="stepper__btn" type="button" :disabled="!canDec" aria-label="减少" @click="change(-1)">
      <LumaIcon name="minus" />
    </button>
    <input
      class="stepper__value stepper__input"
      type="text"
      inputmode="decimal"
      :value="draft"
      :aria-label="ariaLabel"
      @focus="onFocus"
      @input="onInput"
      @blur="commit"
      @keydown="onKeydown"
    >
    <button class="stepper__btn" type="button" :disabled="!canInc" aria-label="增加" @click="change(1)">
      <LumaIcon name="plus" />
    </button>
  </div>
</template>
