<script setup lang="ts">
withDefaults(defineProps<{ content: string; position?: "top" | "bottom" }>(), { position: "top" });
</script>

<template>
  <span class="luma-tooltip" :data-tip="content" :data-tip-pos="position === 'bottom' ? 'bottom' : undefined">
    <slot />
  </span>
</template>
