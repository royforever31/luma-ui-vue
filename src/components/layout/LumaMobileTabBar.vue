<script setup lang="ts">
import LumaIcon from "../ui/LumaIcon.vue";

export interface MobileTabItem { key: string; label: string; icon: string; badge?: string | number; }
withDefaults(defineProps<{ modelValue: string; items: MobileTabItem[]; ariaLabel?: string }>(), { ariaLabel: "底部导航" });
const emit = defineEmits<{ "update:modelValue": [key: string] }>();
</script>

<template>
  <nav class="luma-mobile-tabbar" :aria-label="ariaLabel">
    <button
      v-for="item in items"
      :key="item.key"
      class="luma-mobile-tabbar__item"
      :class="{ 'is-active': item.key === modelValue }"
      type="button"
      :aria-current="item.key === modelValue ? 'page' : undefined"
      @click="emit('update:modelValue', item.key)"
    >
      <span class="luma-mobile-tabbar__icon"><LumaIcon :name="item.icon" /><i v-if="item.badge !== undefined">{{ item.badge }}</i></span>
      <span>{{ item.label }}</span>
    </button>
  </nav>
</template>
