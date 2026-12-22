<script setup lang="ts">
withDefaults(defineProps<{
  variant?: "text" | "title" | "avatar" | "button" | "rect";
  width?: string;
  height?: string;
  rows?: number;
  animated?: boolean;
}>(), { variant: "text", rows: 1, animated: true });
</script>

<template>
  <div v-if="variant === 'text' && rows > 1" class="luma-skeleton-group">
    <span
      v-for="index in rows"
      :key="index"
      class="skeleton"
      :class="{ 'skeleton--text': true, 'luma-skeleton--static': !animated }"
      :style="{ width: index === rows && rows > 1 ? '68%' : (width || '100%'), height: height || undefined }"
    ></span>
  </div>
  <span
    v-else
    class="skeleton"
    :class="[`skeleton--${variant}`, `luma-skeleton--${variant}`, { 'luma-skeleton--static': !animated }]"
    :style="{ width, height }"
  ></span>
</template>
