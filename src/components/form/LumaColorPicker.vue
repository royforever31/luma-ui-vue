<script setup lang="ts">
import { ref, watch } from "vue";

const props = withDefaults(defineProps<{
  modelValue?: string;
  presets?: string[];
  ariaLabel?: string;
}>(), {
  modelValue: "#0F7B84",
  presets: () => ["#0F7B84", "#B45332", "#2F5F8F", "#5C7A36", "#42495C", "#6C5CE0", "#D4536E", "#C47A27", "#1F8A68", "#C65F9A"],
  ariaLabel: "颜色选择"
});
const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const custom = ref(props.modelValue);
watch(() => props.modelValue, (value) => { custom.value = value; });
function pick(value: string) { emit("update:modelValue", value); }
function onCustom(event: Event) {
  const value = (event.target as HTMLInputElement).value;
  custom.value = value;
  if (/^#[0-9a-fA-F]{6}$/.test(value)) emit("update:modelValue", value);
}
</script>

<template>
  <div class="luma-color-picker" role="group" :aria-label="ariaLabel">
    <div class="luma-color-picker__swatches">
      <button
        v-for="color in presets"
        :key="color"
        class="luma-color-picker__swatch"
        :class="{ 'is-active': color.toLowerCase() === modelValue.toLowerCase() }"
        type="button"
        :style="{ '--sw': color }"
        :aria-label="`选择颜色 ${color}`"
        :aria-pressed="color.toLowerCase() === modelValue.toLowerCase() ? 'true' : 'false'"
        @click="pick(color)"
      ></button>
    </div>
    <div class="luma-color-picker__custom">
      <label class="luma-color-picker__preview" :style="{ background: modelValue }">
        <input type="color" :value="modelValue" aria-label="自定义颜色" @input="onCustom">
      </label>
      <input class="input luma-color-picker__hex" type="text" :value="custom" maxlength="7" aria-label="颜色 Hex" @input="onCustom">
    </div>
  </div>
</template>
