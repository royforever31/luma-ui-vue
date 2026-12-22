<script setup lang="ts">
export interface RadioOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}

withDefaults(defineProps<{
  modelValue: string;
  options: RadioOption[];
  name?: string;
  ariaLabel?: string;
}>(), { name: "luma-radio", ariaLabel: "单选组" });

const emit = defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<template>
  <div class="check-stack" role="radiogroup" :aria-label="ariaLabel">
    <label v-for="option in options" :key="option.value" class="check">
      <input
        class="check__input check__input--radio"
        type="radio"
        :name="name"
        :value="option.value"
        :checked="modelValue === option.value"
        :disabled="option.disabled"
        @change="emit('update:modelValue', option.value)"
      >
      <span class="check__box" aria-hidden="true">
        <svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true">
          <path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"></path>
          <path class="check__dash" d="M4.2 8h7.6"></path>
        </svg>
      </span>
      <span class="check__text">{{ option.label }}<small v-if="option.hint">{{ option.hint }}</small></span>
    </label>
  </div>
</template>
