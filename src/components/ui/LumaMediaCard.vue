<script setup lang="ts">
import LumaCheckbox from "../form/LumaCheckbox.vue";
import LumaIconButton from "./LumaIconButton.vue";
import LumaTag from "./LumaTag.vue";

withDefaults(defineProps<{
  title: string;
  subtitle?: string;
  ratio?: string;
  tag?: string;
  tone?: string;
  background?: string;
  src?: string;
  selected?: boolean;
  liked?: boolean;
  selectable?: boolean;
  likeable?: boolean;
  overlay?: boolean;
}>(), {
  selected: false,
  liked: false,
  selectable: true,
  likeable: true,
  overlay: true,
  tone: "brand"
});
const emit = defineEmits<{
  "update:selected": [value: boolean];
  "update:liked": [value: boolean];
  preview: [];
  download: [];
}>();
</script>

<template>
  <article class="luma-media-card" :class="{ 'is-selected': selected }">
    <div class="luma-media-card__thumb" :style="src ? { backgroundImage: `url(${src})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background }">
      <span v-if="ratio" class="luma-media-card__ratio">{{ ratio }}</span>
      <LumaCheckbox v-if="selectable" class="luma-media-card__check" :model-value="selected" hide-text :label="`选择 ${title}`" @update:model-value="emit('update:selected', $event)" />
      <LumaIconButton v-if="likeable" class="luma-media-card__like" :icon="liked ? 'heart' : 'star'" :label="liked ? '取消收藏' : '收藏'" :aria-pressed="liked ? 'true' : 'false'" @click="emit('update:liked', !liked)" />
      <div v-if="overlay" class="luma-media-card__overlay">
        <slot name="overlay">
          <LumaIconButton icon="eye" label="预览素材" @click="emit('preview')" />
          <LumaIconButton icon="download" label="下载素材" @click="emit('download')" />
        </slot>
      </div>
    </div>
    <div class="luma-media-card__body">
      <div class="luma-media-card__title"><b>{{ title }}</b><LumaTag v-if="tag" :tone="tone">{{ tag }}</LumaTag></div>
      <span v-if="subtitle">{{ subtitle }}</span>
      <slot />
    </div>
  </article>
</template>
