<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string;
  title?: string;
  description?: string;
  align?: "start" | "center";
}>(), { align: "start" });
</script>

<template>
  <header class="luma-page-header" :class="`luma-page-header--${align}`">
    <div class="luma-page-header__main">
      <span v-if="eyebrow" class="eyebrow luma-page-header__eyebrow">{{ eyebrow }}</span>
      <h1 v-if="title || $slots.title" class="luma-page-header__title"><slot name="title">{{ title }}</slot></h1>
      <p v-if="description || $slots.description" class="luma-page-header__desc"><slot name="description">{{ description }}</slot></p>
      <slot />
    </div>
    <div v-if="$slots.actions" class="luma-page-header__actions"><slot name="actions" /></div>
  </header>
</template>
