<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { formatBytes } from "@/utils/format";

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
function removeFile(id: string) {
  emit("update:modelValue", props.modelValue.filter((file) => file.id !== id));
}
</script>

<template>
  <div>
    <label
      class="upload"
      :class="{ 'is-dragover': dragging }"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="dragging = false"
      @drop.prevent="onDrop"
    >
      <input ref="input" class="upload__input" type="file" :multiple="multiple" :accept="accept" :aria-label="ariaLabel" @change="onChange">
      <span class="upload__icon"><LumaIcon name="upload" /></span>
      <span class="upload__title"><em>点击上传</em>，或将文件拖到这里</span>
      <span class="upload__hint">{{ hint }}</span>
    </label>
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
