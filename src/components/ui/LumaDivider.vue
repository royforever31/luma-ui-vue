<script setup lang="ts">
withDefaults(defineProps<{ vertical?: boolean; soft?: boolean; label?: string }>(), { vertical: false, soft: false });
</script>

<template>
  <div v-if="label" class="luma-divider-label"><span>{{ label }}</span></div>
  <div v-else class="divider" :class="{ 'divider--soft': soft, 'divider--y': vertical }" role="separator"></div>
</template>
