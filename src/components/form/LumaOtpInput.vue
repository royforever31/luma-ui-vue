<script setup lang="ts">
import { nextTick, ref } from "vue";
const props = withDefaults(defineProps<{
  modelValue: string;
  length?: number;
  disabled?: boolean;
  label?: string;
}>(), { length: 6, disabled: false, label: "验证码" });
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const refs = ref<HTMLInputElement[]>([]);
function digits() { return Array.from({ length: props.length }, (_, index) => props.modelValue[index] || ""); }
function update(index: number, value: string) {
  const chars = digits();
  const char = value.replace(/\D/g, "").slice(-1);
  if (!char && !value) { chars[index] = ""; }
  else if (char) { chars[index] = char; }
  const next = chars.join("").slice(0, props.length);
  emit("update:modelValue", next);
  if (char && index < props.length - 1) nextTick(() => refs.value[index + 1]?.focus());
}
function onKeydown(index: number, event: KeyboardEvent) {
  if (event.key === "Backspace" && !digits()[index] && index > 0) {
    const chars = digits(); chars[index - 1] = ""; emit("update:modelValue", chars.join("")); nextTick(() => refs.value[index - 1]?.focus());
  }
  if (event.key === "ArrowLeft" && index > 0) refs.value[index - 1]?.focus();
  if (event.key === "ArrowRight" && index < props.length - 1) refs.value[index + 1]?.focus();
}
function onPaste(event: ClipboardEvent) {
  const text = event.clipboardData?.getData("text") || "";
  const clean = text.replace(/\D/g, "").slice(0, props.length);
  if (!clean) return;
  event.preventDefault();
  emit("update:modelValue", clean);
  nextTick(() => refs.value[Math.min(clean.length, props.length - 1)]?.focus());
}
</script>

<template>
  <div class="luma-otp" role="group" :aria-label="label">
    <input
      v-for="(digit, index) in digits()"
      :key="index"
      :ref="(el) => { if (el) refs[index] = el as HTMLInputElement; }"
      class="input luma-otp__input"
      type="text"
      inputmode="numeric"
      autocomplete="one-time-code"
      maxlength="1"
      :value="digit"
      :disabled="disabled"
      :aria-label="`${label}第 ${index + 1} 位`"
      @input="update(index, ($event.target as HTMLInputElement).value)"
      @keydown="onKeydown(index, $event)"
      @paste="onPaste"
    >
  </div>
</template>
