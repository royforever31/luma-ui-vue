<script setup lang="ts">
import LumaIcon from "../ui/LumaIcon.vue";
import { useToast } from "@/composables/toast";

const { toasts, icons, dismissToast } = useToast();
</script>

<template>
  <div class="toast-stack" aria-live="polite">
    <div
      v-for="toast in toasts"
      :key="toast.id"
      class="toast"
      :class="{ 'is-leaving': toast.leaving }"
      :data-tone="toast.tone"
      role="status"
    >
      <span class="toast__icon"><LumaIcon :name="icons[toast.tone] || 'info'" /></span>
      <div class="toast__body">
        <div class="toast__title">{{ toast.title }}</div>
        <div v-if="toast.message" class="toast__desc">{{ toast.message }}</div>
        <button v-if="toast.action" class="toast__action" type="button" @click="toast.action.onClick?.(); dismissToast(toast.id)">{{ toast.action.label }}</button>
      </div>
      <button class="toast__close" type="button" aria-label="关闭提示" @click="dismissToast(toast.id)">
        <LumaIcon name="x" />
      </button>
    </div>
  </div>
</template>
