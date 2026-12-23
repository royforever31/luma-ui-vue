<script setup lang="ts">
withDefaults(defineProps<{ label?: string; dense?: boolean }>(), { label: "列表", dense: false });
</script>

<template>
  <div class="luma-list" :class="{ 'luma-list--dense': dense }" role="list" :aria-label="label"><slot /></div>
</template>
