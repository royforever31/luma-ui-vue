<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

withDefaults(defineProps<{
  active?: boolean;
  count?: number | string;
  removable?: boolean;
  icon?: string;
  tone?: string;
}>(), { active: false, removable: false, tone: "neutral" });

defineEmits<{ remove: []; toggle: [] }>();
</script>

<template>
  <span class="chip" :class="{ 'is-active': active }" :data-tone="tone">
    <LumaIcon v-if="icon" :name="icon" />
    <slot />
    <span v-if="count !== undefined" class="chip__count">{{ count }}</span>
    <button v-if="removable" class="chip__x" type="button" aria-label="移除" @click.stop="$emit('remove')">
      <LumaIcon name="x" />
    </button>
    <button v-else-if="active" class="chip__x" type="button" aria-label="取消筛选" @click.stop="$emit('toggle')">
      <LumaIcon name="x" />
    </button>
  </span>
</template>
