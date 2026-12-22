<script setup lang="ts">
import { provide, reactive } from "vue";
import { FormKey, validateValue, type FormContext, type FormItemHandle, type FormRule } from "./formContext";

const props = withDefaults(defineProps<{
  model: Record<string, unknown>;
  rules?: Record<string, FormRule[]>;
  layout?: "vertical" | "horizontal" | "inline";
  ariaLabel?: string;
}>(), { rules: () => ({}), layout: "vertical", ariaLabel: "表单" });

const emit = defineEmits<{ submit: [model: Record<string, unknown>]; validate: [valid: boolean] }>();
const items = new Map<string, FormItemHandle>();

function validateField(prop: string, value?: unknown): boolean {
  const item = items.get(prop);
  if (!item) return true;
  return item.validate();
}
function register(item: FormItemHandle) { items.set(item.prop, item); }
function unregister(item: FormItemHandle) { if (items.get(item.prop) === item) items.delete(item.prop); }
function validate(): boolean {
  let valid = true;
  items.forEach((item, prop) => {
    const value = item.validate();
    if (!value) valid = false;
  });
  emit("validate", valid);
  return valid;
}
function clearValidate() { items.forEach((item) => item.clear()); }

const context: FormContext = { model: props.model, rules: props.rules, items, register, unregister, validateField };
provide(FormKey, context);

function onSubmit(event: Event) {
  event.preventDefault();
  if (validate()) emit("submit", props.model);
}
defineExpose({ validate, clearValidate, context });
</script>

<template>
  <form class="luma-form" :class="`luma-form--${layout}`" :aria-label="ariaLabel" novalidate @submit="onSubmit">
    <slot :validate="validate" :clear-validate="clearValidate" />
  </form>
</template>
