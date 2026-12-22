<script setup lang="ts">
import LumaIcon from "../ui/LumaIcon.vue";
import { useNotifications } from "@/composables/notification";
import { TOAST_ICONS } from "@/composables/toast";

const { notifications, dismissNotification, markNotificationRead } = useNotifications();
</script>

<template>
  <div class="notification-stack" aria-live="polite">
    <div
      v-for="item in notifications"
      :key="item.id"
      class="notification"
      :class="{ 'is-read': item.read }"
      :data-tone="item.tone || 'brand'"
      role="status"
    >
      <span class="notification__icon"><LumaIcon :name="TOAST_ICONS[item.tone || 'brand'] || 'bell'" /></span>
      <div class="notification__body" @click="markNotificationRead(item.id)">
        <div class="notification__title">{{ item.title }}</div>
        <div v-if="item.message" class="notification__desc">{{ item.message }}</div>
        <span class="notification__time">{{ item.time }}</span>
      </div>
      <button class="toast__close" type="button" aria-label="关闭通知" @click="dismissNotification(item.id)"><LumaIcon name="x" /></button>
    </div>
  </div>
</template>
