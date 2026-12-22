<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { formatBytes } from "@/utils/format";
import type { UploadFileItem } from "./LumaUploadDropzone.vue";

const props = withDefaults(defineProps<{
  modelValue: UploadFileItem[];
  label?: string;
  hint?: string;
  multiple?: boolean;
  accept?: string;
  ariaLabel?: string;
}>(), { label: "添加附件", hint: "PDF / DOCX / XLSX，≤ 20 MB", multiple: true, accept: undefined, ariaLabel: "添加附件" });
const emit = defineEmits<{ "update:modelValue": [files: UploadFileItem[]] }>();
const input = ref<HTMLInputElement | null>(null);

function onChange(event: Event) {
  const files = (event.target as HTMLInputElement).files;
  if (!files) return;
  const incoming = Array.from(files).map((file) => ({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    size: file.size,
    type: file.type
  }));
  emit("update:modelValue", [...props.modelValue, ...incoming]);
  if (input.value) input.value.value = "";
}
function removeFile(id: string) {
  emit("update:modelValue", props.modelValue.filter((file) => file.id !== id));
}
</script>

<template>
  <div class="upload-inline">
    <label class="btn btn--outline btn--sm upload-trigger">
      <input ref="input" class="upload__input" type="file" :multiple="multiple" :accept="accept" :aria-label="ariaLabel" @change="onChange">
      <LumaIcon name="upload" />{{ label }}
    </label>
    <span class="upload-inline__hint">{{ hint }}</span>
    <div class="upload__list">
      <span v-for="file in modelValue" :key="file.id" class="file-chip">
        <LumaIcon name="file" />
        <b style="font-weight:600">{{ file.name }}</b>
        <small>{{ formatBytes(file.size) }}</small>
        <button type="button" :aria-label="`移除 ${file.name}`" @click="removeFile(file.id)"><LumaIcon name="x" /></button>
      </span>
    </div>
  </div>
</template>
