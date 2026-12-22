<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

withDefaults(defineProps<{
  tone?: string;
  icon?: string;
  closable?: boolean;
  active?: boolean;
  dot?: boolean;
}>(), { tone: "neutral", closable: false, active: false, dot: false });
const emit = defineEmits<{ close: [] }>();
</script>

<template>
  <span class="tag luma-tag" :class="{ 'is-active': active }" :data-tone="tone">
    <span v-if="dot" class="luma-tag__dot"></span>
    <LumaIcon v-if="icon" :name="icon" />
    <slot />
    <button v-if="closable" type="button" class="luma-tag__close" aria-label="移除标签" @click.stop="emit('close')"><LumaIcon name="x" /></button>
  </span>
</template>
