<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { formatBytes } from "@/utils/format";
import { fileExtension, fileKind, fileKindLabel } from "@/utils/upload";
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
const dragging = ref(false);

function addFiles(fileList: FileList | null) {
  if (!fileList || !fileList.length) return;
  const incoming = Array.from(fileList).map((file) => ({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    size: file.size,
    type: file.type
  }));
  emit("update:modelValue", [...props.modelValue, ...incoming]);
}
function onChange(event: Event) {
  addFiles((event.target as HTMLInputElement).files);
  if (input.value) input.value.value = "";
}
function onDrop(event: DragEvent) {
  dragging.value = false;
  addFiles(event.dataTransfer?.files ?? null);
}
function onDragLeave(event: DragEvent) {
  const current = event.currentTarget as HTMLElement | null;
  if (current && event.relatedTarget instanceof Node && current.contains(event.relatedTarget)) return;
  dragging.value = false;
}
function removeFile(id: string) {
  emit("update:modelValue", props.modelValue.filter((file) => file.id !== id));
}
</script>

<template>
  <div
    class="upload-inline"
    :class="{ 'is-dragover': dragging }"
    @dragover.prevent="dragging = true"
    @dragleave.prevent="onDragLeave"
    @drop.prevent="onDrop"
  >
    <div class="upload-inline__head">
      <label class="btn btn--outline btn--sm upload-trigger">
        <input ref="input" class="upload__input" type="file" :multiple="multiple" :accept="accept" :aria-label="ariaLabel" @change="onChange">
        <LumaIcon name="paperclip" />{{ label }}
      </label>
      <span class="upload-inline__hint">{{ hint }}</span>
      <span v-if="modelValue.length" class="upload-inline__count">{{ modelValue.length }} 个附件</span>
    </div>
    <ul v-if="modelValue.length" class="upload-file-list">
      <li v-for="file in modelValue" :key="file.id" class="upload-file">
        <span class="upload-type" :data-kind="fileKind(file.name, file.type)">{{ fileExtension(file.name) }}</span>
        <span class="upload-file__info">
          <b class="upload-file__name" :title="file.name">{{ file.name }}</b>
          <small class="upload-file__meta">{{ formatBytes(file.size) }} · {{ fileKindLabel(fileKind(file.name, file.type)) }}</small>
        </span>
        <button class="upload-file__remove" type="button" :aria-label="`移除 ${file.name}`" @click="removeFile(file.id)"><LumaIcon name="x" /></button>
      </li>
    </ul>
  </div>
</template>
