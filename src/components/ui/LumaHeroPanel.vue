<script setup lang="ts">
withDefaults(defineProps<{
  tone?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  compact?: boolean;
}>(), { tone: "brand", compact: false });
</script>

<template>
  <section class="luma-hero-panel" :class="{ 'luma-hero-panel--compact': compact }" :data-tone="tone">
    <div class="luma-hero-panel__main">
      <span v-if="eyebrow" class="luma-hero-panel__eyebrow">{{ eyebrow }}</span>
      <slot name="badges" />
      <h2 v-if="title || $slots.title" class="luma-hero-panel__title"><slot name="title">{{ title }}</slot></h2>
      <p v-if="description || $slots.description" class="luma-hero-panel__desc"><slot name="description">{{ description }}</slot></p>
      <div v-if="$slots.meta" class="luma-hero-panel__meta"><slot name="meta" /></div>
      <slot />
      <div v-if="$slots.actions" class="luma-hero-panel__actions"><slot name="actions" /></div>
    </div>
    <div v-if="$slots.aside" class="luma-hero-panel__aside"><slot name="aside" /></div>
  </section>
</template>
