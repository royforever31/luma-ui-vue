<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { formatBytes } from "@/utils/format";

export interface GalleryUploadItem {
  id: string;
  name: string;
  size: number;
  status: "uploading" | "done" | "error";
  progress?: number;
  src?: string;
  background?: string;
}
const props = withDefaults(defineProps<{
  modelValue: GalleryUploadItem[];
  max?: number;
  accept?: string;
  ariaLabel?: string;
}>(), { max: 8, accept: "image/*", ariaLabel: "上传图片" });
const emit = defineEmits<{ "update:modelValue": [items: GalleryUploadItem[]]; preview: [item: GalleryUploadItem] }>();
const input = ref<HTMLInputElement | null>(null);

function onChange(event: Event) {
  const files = (event.target as HTMLInputElement).files;
  if (!files) return;
  const incoming = Array.from(files).slice(0, Math.max(0, props.max - props.modelValue.length)).map((file, index) => {
    let src = "";
    try { if (typeof URL !== "undefined" && URL.createObjectURL) src = URL.createObjectURL(file); } catch { /* ignore */ }
    return {
      id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
      name: file.name,
      size: file.size,
      status: "done" as const,
      progress: 100,
      src
    };
  });
  emit("update:modelValue", [...props.modelValue, ...incoming]);
  if (input.value) input.value.value = "";
}
function remove(id: string) {
  emit("update:modelValue", props.modelValue.filter((item) => item.id !== id));
}
function retry(id: string) {
  emit("update:modelValue", props.modelValue.map((item) => item.id === id ? { ...item, status: "done", progress: 100 } : item));
}
</script>

<template>
  <div class="luma-upload-gallery">
    <div class="luma-upload-gallery__grid">
      <div v-for="item in modelValue" :key="item.id" class="luma-upload-gallery__card" :class="`is-${item.status}`">
        <div class="luma-upload-gallery__thumb" :style="item.src ? { backgroundImage: `url(${item.src})` } : { background: item.background || 'var(--grad-brand-soft)' }">
          <LumaIcon v-if="!item.src && !item.background" name="image" />
          <span v-if="item.status === 'uploading'" class="luma-upload-gallery__mask"><b>{{ item.progress || 0 }}%</b><span class="progress" data-tone="brand"><span class="progress__bar" :style="{ width: `${item.progress || 0}%` }"></span></span></span>
          <span v-else-if="item.status === 'error'" class="luma-upload-gallery__mask is-error"><LumaIcon name="alert-circle" /><b>上传失败</b></span>
          <div v-else class="luma-upload-gallery__actions">
            <button type="button" aria-label="预览图片" @click="emit('preview', item)"><LumaIcon name="eye" /></button>
            <button type="button" aria-label="移除图片" @click="remove(item.id)"><LumaIcon name="trash" /></button>
          </div>
        </div>
        <div class="luma-upload-gallery__meta">
          <b :title="item.name">{{ item.name }}</b>
          <small v-if="item.status === 'done'">{{ formatBytes(item.size) }}</small>
          <button v-else-if="item.status === 'error'" type="button" class="luma-upload-gallery__retry" @click="retry(item.id)">重试</button>
          <button v-else type="button" class="luma-upload-gallery__retry" @click="remove(item.id)">取消</button>
        </div>
      </div>
      <label v-if="modelValue.length < max" class="luma-upload-gallery__add">
        <input ref="input" class="upload__input" type="file" :multiple="true" :accept="accept" :aria-label="ariaLabel" @change="onChange">
        <LumaIcon name="plus" />
        <span>上传图片</span>
        <small>{{ modelValue.length }} / {{ max }}</small>
      </label>
    </div>
  </div>
</template>
