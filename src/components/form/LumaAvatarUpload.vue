<script setup lang="ts">
import { ref } from "vue";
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
const meta = ref(props.hint);

function onChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  let url = "";
  try {
    if (typeof URL !== "undefined" && URL.createObjectURL) url = URL.createObjectURL(file);
    else {
      const reader = new FileReader();
      reader.onload = () => emit("update:modelValue", String(reader.result || ""));
      reader.readAsDataURL(file);
    }
  } catch { /* ignore */ }
  meta.value = `${file.name} · ${formatBytes(file.size)}`;
  emit("update:modelValue", url);
  emit("change", file);
  if (input.value) input.value.value = "";
}
function remove() {
  meta.value = props.hint;
  emit("update:modelValue", "");
}
</script>

<template>
  <div class="uploader">
    <span
      class="uploader__preview"
      :class="{ 'uploader__preview--wide': shape === 'cover', 'has-image': !!modelValue }"
      :style="modelValue ? { backgroundImage: `url(${modelValue})` } : undefined"
      aria-hidden="true"
    >
      <template v-if="shape === 'cover'"><LumaIcon name="image" /></template>
      <template v-else>{{ fallback }}</template>
    </span>
    <div class="uploader__body">
      <span class="uploader__title">{{ label }}</span>
      <span class="uploader__meta">{{ meta }}</span>
      <div class="uploader__actions">
        <label class="btn btn--outline btn--sm upload-trigger">
          上传{{ shape === "cover" ? "封面" : "图片" }}
          <input ref="input" class="upload__input" type="file" :accept="accept" :aria-label="`上传${label}`" @change="onChange">
        </label>
        <button class="btn btn--ghost btn--sm" type="button" @click="remove">移除</button>
      </div>
    </div>
  </div>
</template>
