<script setup lang="ts">
import { computed, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { formatBytes } from "@/utils/format";

const props = withDefaults(defineProps<{
  modelValue?: string;
  label: string;
  hint?: string;
  shape?: "avatar" | "cover";
  fallback?: string;
  accept?: string;
}>(), { modelValue: "", hint: "支持 JPG / PNG，建议 1:1，≤ 2 MB", shape: "avatar", fallback: "林", accept: "image/*" });
const emit = defineEmits<{ "update:modelValue": [url: string]; change: [file: File] }>();
const input = ref<HTMLInputElement | null>(null);
const localMeta = ref("");
const dragging = ref(false);
const meta = computed(() => localMeta.value || props.hint);
const kindLabel = computed(() => props.shape === "cover" ? "封面" : "图片");

watch(() => props.modelValue, (value, previous) => {
  if (!value && previous) localMeta.value = "";
});

function openPicker() {
  input.value?.click();
}
function handleFile(file: File) {
  localMeta.value = `${file.name} · ${formatBytes(file.size)}`;
  emit("change", file);
  try {
    if (typeof URL !== "undefined" && URL.createObjectURL) {
      emit("update:modelValue", URL.createObjectURL(file));
    } else {
      const reader = new FileReader();
      reader.onload = () => emit("update:modelValue", String(reader.result || ""));
      reader.readAsDataURL(file);
    }
  } catch { /* ignore */ }
}
function onChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) handleFile(file);
  if (input.value) input.value.value = "";
}
function onDrop(event: DragEvent) {
  dragging.value = false;
  const file = event.dataTransfer?.files?.[0];
  if (file) handleFile(file);
}
function onDragLeave(event: DragEvent) {
  const current = event.currentTarget as HTMLElement | null;
  if (current && event.relatedTarget instanceof Node && current.contains(event.relatedTarget)) return;
  dragging.value = false;
}
function remove() {
  localMeta.value = "";
  emit("update:modelValue", "");
}
</script>

<template>
  <div class="uploader" :class="[`uploader--${shape}`, { 'has-image': !!modelValue, 'is-dragover': dragging }]">
    <button
      type="button"
      class="uploader__preview"
      :class="{ 'is-dragover': dragging }"
      :aria-label="modelValue ? `更换${label}` : `上传${label}`"
      @click="openPicker"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onDrop"
    >
      <img v-if="modelValue" class="uploader__image" :src="modelValue" alt="">
      <span v-else class="uploader__placeholder" aria-hidden="true">
        <span v-if="shape === 'avatar'" class="uploader__fallback">{{ fallback }}</span>
        <template v-else>
          <LumaIcon name="image" />
          <small>16 : 9</small>
        </template>
      </span>
      <span class="uploader__overlay" aria-hidden="true">
        <LumaIcon :name="shape === 'avatar' ? 'edit' : 'upload'" />
        <b>{{ modelValue ? "更换" : "上传" }}</b>
      </span>
    </button>
    <div class="uploader__body">
      <div class="uploader__head">
        <span class="uploader__title">{{ label }}</span>
        <span v-if="modelValue" class="uploader__flag"><LumaIcon name="check-circle" />已设置</span>
      </div>
      <span class="uploader__meta" :title="meta">{{ meta }}</span>
      <div class="uploader__actions">
        <label class="btn btn--outline btn--sm upload-trigger">
          <input ref="input" class="upload__input" type="file" :accept="accept" :aria-label="`上传${label}`" @change="onChange">
          <LumaIcon name="upload" />{{ modelValue ? "更换" : "上传" }}{{ kindLabel }}
        </label>
        <button v-if="modelValue" class="btn btn--ghost btn--sm uploader__remove" type="button" @click="remove">
          <LumaIcon name="trash" />移除
        </button>
      </div>
    </div>
  </div>
</template>
