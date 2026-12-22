<script setup lang="ts">
export interface TimelineItem {
  title: string;
  meta?: string;
  time?: string;
  tone?: string;
  active?: boolean;
}
withDefaults(defineProps<{ items: TimelineItem[] }>(), {});
</script>

<template>
  <div class="timeline luma-timeline">
    <div v-for="(item, index) in items" :key="`${item.title}-${index}`" class="timeline__item" :data-tone="item.tone || 'brand'">
      <span class="timeline__dot" :class="{ 'timeline__dot--pulse': item.active }"></span>
      <div class="timeline__title"><b>{{ item.title }}</b></div>
      <div v-if="item.meta || item.time" class="timeline__meta">
        <span v-if="item.time">{{ item.time }}</span>
        <span v-if="item.time && item.meta"> · </span>
        <span v-if="item.meta">{{ item.meta }}</span>
      </div>
      <slot :item="item" :index="index" />
    </div>
  </div>
</template>
