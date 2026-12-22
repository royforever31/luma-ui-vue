<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

export interface PreviewImage { src?: string; background?: string; title?: string; alt?: string; }
const props = withDefaults(defineProps<{
  open: boolean;
  images: PreviewImage[];
  startIndex?: number;
}>(), { startIndex: 0 });
const emit = defineEmits<{ "update:open": [value: boolean] }>();
const index = ref(props.startIndex);
const current = computed(() => props.images[index.value] || props.images[0]);

watch(() => props.open, (value) => { if (value) index.value = Math.min(Math.max(0, props.startIndex), Math.max(0, props.images.length - 1)); });
function close() { emit("update:open", false); }
function move(delta: number) {
  if (!props.images.length) return;
  index.value = (index.value + delta + props.images.length) % props.images.length;
}
function onKeydown(event: KeyboardEvent) {
  if (!props.open) return;
  if (event.key === "Escape") { event.stopPropagation(); close(); }
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <Teleport to="body">
    <div v-if="open && current" class="luma-image-preview" role="dialog" aria-modal="true" aria-label="图片预览" @click.self="close">
      <div class="luma-image-preview__stage">
        <button class="luma-image-preview__close" type="button" aria-label="关闭预览" @click="close"><LumaIcon name="x" /></button>
        <button v-if="images.length > 1" class="luma-image-preview__nav is-prev" type="button" aria-label="上一张" @click="move(-1)"><LumaIcon name="chevron-left" /></button>
        <div class="luma-image-preview__media">
          <img v-if="current.src" :src="current.src" :alt="current.alt || current.title || '预览图片'">
          <div v-else class="luma-image-preview__placeholder" :style="{ background: current.background || 'var(--grad-brand)' }"><LumaIcon name="image" /></div>
        </div>
        <button v-if="images.length > 1" class="luma-image-preview__nav is-next" type="button" aria-label="下一张" @click="move(1)"><LumaIcon name="chevron-right" /></button>
        <div class="luma-image-preview__bar">
          <span>{{ current.title || current.alt || "图片预览" }}</span>
          <span>{{ index + 1 }} / {{ images.length }}</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>
