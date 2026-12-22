<script setup lang="ts">
withDefaults(defineProps<{
  name?: string;
  tone?: string;
  size?: "sm" | "md" | "lg";
  round?: boolean;
  solid?: boolean;
  status?: boolean;
}>(), { name: "林", tone: "brand", size: "md", round: true, solid: false, status: false });
</script>

<template>
  <span
    class="avatar"
    :class="[size !== 'md' ? `avatar--${size}` : '', { 'avatar--round': round, 'avatar--solid': solid }]"
    :data-tone="tone"
  >
    {{ name }}
    <span v-if="status" class="avatar__status"></span>
  </span>
</template>
