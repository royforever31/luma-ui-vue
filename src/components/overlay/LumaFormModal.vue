<script setup lang="ts">
import { ref } from "vue";
import LumaModal from "./LumaModal.vue";
import LumaForm from "../form/LumaForm.vue";
import LumaButton from "../ui/LumaButton.vue";
import type { FormRule } from "../form/formContext";

const props = withDefaults(defineProps<{
  open: boolean;
  title: string;
  description?: string;
  icon?: string;
  tone?: string;
  size?: "sm" | "md" | "lg";
  model: Record<string, unknown>;
  rules?: Record<string, FormRule[]>;
  loading?: boolean;
  submitText?: string;
  cancelText?: string;
  submitIcon?: string;
}>(), {
  description: "",
  icon: "edit",
  tone: "brand",
  size: "md",
  rules: () => ({}),
  loading: false,
  submitText: "保存",
  cancelText: "取消",
  submitIcon: "check",
});

const emit = defineEmits<{
  "update:open": [value: boolean];
  submit: [model: Record<string, unknown>];
  validate: [valid: boolean];
}>();

const formRef = ref<InstanceType<typeof LumaForm> | null>(null);

function close() {
  if (props.loading) return;
  emit("update:open", false);
}

function submit() {
  const valid = formRef.value?.validate() ?? true;
  emit("validate", valid);
  if (valid) emit("submit", props.model);
}

function onFormSubmit(model: Record<string, unknown>) {
  emit("validate", true);
  emit("submit", model);
}

defineExpose({
  clearValidate: () => formRef.value?.clearValidate(),
  formRef,
  validate: () => formRef.value?.validate(),
});
</script>

<template>
  <LumaModal
    :description="description || undefined"
    :icon="icon"
    :open="open"
    :size="size"
    :title="title"
    :tone="tone"
    @update:open="emit('update:open', $event)"
  >
    <LumaForm
      ref="formRef"
      :aria-label="title"
      :model="model"
      :rules="rules"
      @submit="onFormSubmit"
    >
      <slot :close="close" />
    </LumaForm>
    <template #footer="{ close: modalClose }">
      <LumaButton :disabled="loading" variant="ghost" @click="modalClose">
        {{ cancelText }}
      </LumaButton>
      <LumaButton :icon="submitIcon" :loading="loading" @click="submit">
        {{ submitText }}
      </LumaButton>
    </template>
  </LumaModal>
</template>
