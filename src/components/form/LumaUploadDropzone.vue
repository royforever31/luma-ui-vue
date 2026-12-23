<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { formatBytes } from "@/utils/format";
import { fileExtension, fileKind, fileKindLabel } from "@/utils/upload";

export interface UploadFileItem {
  id: string;
  name: string;
  size: number;
  type?: string;
}

const props = withDefaults(defineProps<{
  modelValue: UploadFileItem[];
  hint?: string;
  multiple?: boolean;
  accept?: string;
  ariaLabel?: string;
}>(), {
  hint: "支持 PNG、JPG、PDF、MP4，单个文件不超过 50 MB",
  multiple: true,
  accept: undefined,
  ariaLabel: "上传素材文件"
});
const emit = defineEmits<{ "update:modelValue": [files: UploadFileItem[]] }>();
const dragging = ref(false);
const input = ref<HTMLInputElement | null>(null);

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
  <div class="upload-dropzone">
    <label
      class="upload-zone"
      :class="{ 'is-dragover': dragging }"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onDrop"
    >
      <input ref="input" class="upload__input" type="file" :multiple="multiple" :accept="accept" :aria-label="ariaLabel" @change="onChange">
      <span class="upload-zone__icon"><LumaIcon name="upload" /></span>
      <span class="upload-zone__copy">
        <span class="upload-zone__title">将文件拖到这里，或<em>点击上传</em></span>
        <span class="upload-zone__hint">{{ hint }}</span>
      </span>
      <span class="upload-zone__action" aria-hidden="true"><LumaIcon name="plus" />选择文件</span>
      <span class="upload-zone__release" aria-hidden="true">
        <span class="upload-zone__release-icon"><LumaIcon name="download" /></span>
        <b>松开鼠标，添加到上传</b>
        <small>支持一次拖入多个文件</small>
      </span>
    </label>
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
