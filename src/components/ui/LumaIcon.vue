<script setup lang="ts">
withDefaults(defineProps<{ name: string; size?: number | string }>(), { size: undefined });
</script>

<template>
  <svg class="icon" :style="size ? { width: `${size}px`, height: `${size}px` } : undefined" aria-hidden="true">
    <use :href="`#i-${name}`"></use>
  </svg>
</template>
