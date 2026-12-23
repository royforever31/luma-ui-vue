<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";
import LumaCard from "./LumaCard.vue";
import LumaBadge from "./LumaBadge.vue";
import LumaButton from "./LumaButton.vue";

withDefaults(defineProps<{
  name: string;
  description?: string;
  price?: string;
  period?: string;
  features?: string[];
  tone?: string;
  badge?: string;
  icon?: string;
  actionLabel?: string;
  actionVariant?: "primary" | "outline" | "gold" | "ghost";
  highlight?: boolean;
  free?: boolean;
}>(), { features: () => [], tone: "brand", actionVariant: "outline", highlight: false, free: false });
const emit = defineEmits<{ action: [] }>();
</script>

<template>
  <LumaCard class="luma-price-card" :class="{ 'is-highlight': highlight, 'is-free': free }" :variant="highlight ? 'tone' : 'default'" :tone="tone" padding="none">
    <div class="luma-price-card__body">
      <div class="luma-price-card__head">
        <div>
          <div class="luma-price-card__name"><LumaIcon v-if="icon" :name="icon" />{{ name }}</div>
          <p v-if="description" class="luma-price-card__desc">{{ description }}</p>
        </div>
        <LumaBadge v-if="badge" :tone="tone" dot>{{ badge }}</LumaBadge>
      </div>
      <div v-if="price !== undefined || $slots.price" class="luma-price-card__price">
        <slot name="price"><strong>{{ price }}</strong><span v-if="period">{{ period }}</span></slot>
      </div>
      <slot />
      <div v-if="$slots.action || actionLabel" class="luma-price-card__action">
        <slot name="action">
          <LumaButton :variant="actionVariant" block data-toast-title="套餐已选择" data-toast-message="演示环境：这里会进入套餐开通或咨询流程。" data-toast-tone="brand" @click="emit('action')">{{ actionLabel }}</LumaButton>
        </slot>
      </div>
      <ul v-if="features.length" class="luma-price-card__features">
        <li v-for="feature in features" :key="feature"><LumaIcon name="check" />{{ feature }}</li>
      </ul>
      <slot name="footer" />
    </div>
  </LumaCard>
</template>
