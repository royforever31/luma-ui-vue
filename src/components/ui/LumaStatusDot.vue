<script setup lang="ts">
withDefaults(defineProps<{ tone?: string; label?: string; pulse?: boolean }>(), { tone: "green", pulse: false });
</script>

<template>
  <span class="status luma-status" :data-tone="tone">
    <span class="status__dot" :class="{ 'status__dot--pulse': pulse }"></span>
    <span v-if="label || $slots.default"><slot>{{ label }}</slot></span>
  </span>
</template>
