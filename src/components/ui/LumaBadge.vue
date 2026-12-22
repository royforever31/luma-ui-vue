<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

withDefaults(defineProps<{
  tone?: string;
  dot?: boolean;
  icon?: string;
  large?: boolean;
}>(), { tone: "neutral", dot: false, large: false });
</script>

<template>
  <span class="badge" :class="{ 'badge--lg': large }" :data-tone="tone">
    <span v-if="dot" class="badge__dot"></span>
    <LumaIcon v-if="icon" :name="icon" />
    <slot />
  </span>
</template>
