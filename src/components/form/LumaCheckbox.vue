<script setup lang="ts">
import { onMounted, ref, watch } from "vue";

const props = withDefaults(defineProps<{
  modelValue: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  label?: string;
  hideText?: boolean;
}>(), { indeterminate: false, disabled: false, hideText: false });

const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();
const input = ref<HTMLInputElement | null>(null);

function syncIndeterminate() {
  if (input.value) input.value.indeterminate = props.indeterminate;
}
onMounted(syncIndeterminate);
watch(() => props.indeterminate, syncIndeterminate);
</script>

<template>
  <label class="check">
    <input
      ref="input"
      class="check__input"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    >
    <span class="check__box" aria-hidden="true">
      <svg class="check__mark" viewBox="0 0 16 16" aria-hidden="true">
        <path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"></path>
        <path class="check__dash" d="M4.2 8h7.6"></path>
      </svg>
    </span>
    <span v-if="!hideText" class="check__text"><slot>{{ label }}</slot></span>
  </label>
</template>
