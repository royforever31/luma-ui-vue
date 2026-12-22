<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

withDefaults(defineProps<{
  title?: string;
  description?: string;
  icon?: string;
  compact?: boolean;
}>(), { title: "暂无数据", description: "这里还没有内容，稍后再来看看。", icon: "box", compact: false });
</script>

<template>
  <div class="empty luma-empty" :class="{ 'luma-empty--compact': compact }">
    <span v-if="icon" class="luma-empty__art"><LumaIcon :name="icon" /></span>
    <h4 class="empty__title">{{ title }}</h4>
    <p v-if="description" class="empty__desc">{{ description }}</p>
    <div v-if="$slots.default" class="luma-empty__actions"><slot /></div>
  </div>
</template>
