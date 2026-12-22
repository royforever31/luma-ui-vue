<script setup lang="ts">
withDefaults(defineProps<{ size?: "sm" | "lg"; tone?: string }>(), { tone: "brand" });
</script>

<template>
  <span class="spinner" :class="{ 'spinner--sm': size === 'sm', 'spinner--lg': size === 'lg' }" :data-tone="tone" role="status" aria-label="加载中"></span>
</template>
