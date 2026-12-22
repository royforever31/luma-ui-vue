<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{
  modelValue?: string;
  placeholder?: string;
  maxlength?: number;
  rows?: number;
  disabled?: boolean;
  showCount?: boolean;
}>(), { modelValue: "", rows: 3, showCount: false, disabled: false });

const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const count = computed(() => props.maxlength ? `${props.modelValue.length} / ${props.maxlength}` : `${props.modelValue.length} 字`);

function onInput(event: Event) {
  emit("update:modelValue", (event.target as HTMLTextAreaElement).value);
}
</script>

<template>
  <div class="field" style="gap:6px">
    <div v-if="showCount" class="field__label" style="justify-content:flex-end">
      <span class="field__count">{{ count }}</span>
    </div>
    <textarea
      class="input textarea"
      :value="modelValue"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :rows="rows"
      :disabled="disabled"
      @input="onInput"
    ></textarea>
  </div>
</template>
