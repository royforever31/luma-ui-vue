<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

defineProps<{ items: Array<{ label: string; to?: string }>; home?: boolean }>();
</script>

<template>
  <nav class="breadcrumbs" aria-label="面包屑">
    <template v-for="(item, index) in items" :key="item.label">
      <LumaIcon v-if="index > 0" name="chevron-right" />
      <span v-if="index === items.length - 1" class="breadcrumbs__current">{{ item.label }}</span>
      <a v-else-if="item.to" :href="item.to">{{ item.label }}</a>
      <span v-else>{{ item.label }}</span>
    </template>
  </nav>
</template>
