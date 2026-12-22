<script setup lang="ts">
import { inject, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { FormKey, getValueByPath, validateValue, type FormRule } from "./formContext";

const props = withDefaults(defineProps<{
  prop: string;
  label?: string;
  required?: boolean;
  hint?: string;
  rules?: FormRule[];
  optional?: boolean;
}>(), { required: false, optional: false, rules: () => [] });

const form = inject(FormKey, null);
const error = ref("");
const touched = ref(false);

function combinedRules(): FormRule[] {
  const all = [...(form?.rules[props.prop] || []), ...props.rules];
  if (props.required && !all.some((rule) => rule.required)) all.unshift({ required: true, message: `请输入${props.label || props.prop}` });
  return all;
}
function validate(): boolean {
  touched.value = true;
  if (!form) { error.value = ""; return true; }
  const value = getValueByPath(form.model, props.prop);
  error.value = validateValue(value, combinedRules(), form.model);
  return !error.value;
}
function clear() { error.value = ""; touched.value = false; }
function onFocusout() { if (touched.value) validate(); }

const handle = { prop: props.prop, validate, clear };
onMounted(() => form?.register(handle));
onBeforeUnmount(() => form?.unregister(handle));
defineExpose({ validate, clear });
</script>

<template>
  <div class="field luma-form-item" :class="{ 'is-error': !!error, 'is-required': required, 'is-touched': touched }" @focusout="onFocusout">
    <label v-if="label" class="field__label" :for="`field-${prop}`">
      <span class="field__label-text">{{ label }}<span v-if="required" class="field__req">*</span></span>
      <span v-if="optional" class="field__optional">可选</span>
    </label>
    <slot :error="error" :validate="validate" />
    <span v-if="error" class="field__hint field__hint--error" role="alert"><LumaIcon name="alert-circle" />{{ error }}</span>
    <span v-else-if="hint" class="field__hint">{{ hint }}</span>
  </div>
</template>
