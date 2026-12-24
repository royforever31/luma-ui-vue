<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

withDefaults(defineProps<{
  tone?: string;
  variant?: "default" | "tone" | "highlight" | "glass";
  title?: string;
  description?: string;
  icon?: string;
  padding?: "none" | "sm" | "md" | "lg";
}>(), { tone: "brand", variant: "default", padding: "md" });

const variantClass = {
  default: "",
  tone: "card--tone",
  highlight: "card--hl",
  glass: "card--glass"
};
</script>

<template>
  <div class="card luma-card" :class="[variantClass[variant], padding !== 'none' ? `luma-card--pad-${padding}` : '', { 'card--pad': padding !== 'none' }]" :data-tone="tone">
    <div v-if="title || $slots.header || $slots.extra" class="card__head luma-card__head">
      <slot name="header">
        <div>
          <div class="card__title"><LumaIcon v-if="icon" :name="icon" />{{ title }}</div>
          <p v-if="description" class="card__desc">{{ description }}</p>
        </div>
      </slot>
      <slot name="extra" />
    </div>
    <slot />
    <slot name="footer" />
  </div>
</template>
