<script setup lang="ts">
import LumaIcon from "@/components/ui/LumaIcon.vue";
import { useNotifications } from "@/composables/notification";
import { TOAST_ICONS } from "@/composables/toast";

const {
  notifications,
  unreadCount,
  dismissNotification,
  markNotificationRead,
  markAllNotificationsRead
} = useNotifications();

function iconFor(tone?: string) {
  return TOAST_ICONS[tone || "brand"] || "bell";
}
</script>

<template>
  <section class="user-notice" aria-label="通知中心">
    <div class="user-notice__head">
      <span class="user-menu__label user-notice__label">
        通知
        <i v-if="unreadCount" class="user-notice__count" :aria-label="`${unreadCount} 条未读通知`">{{ unreadCount }}</i>
      </span>
      <button
        v-if="unreadCount"
        class="user-notice__action"
        type="button"
        @click="markAllNotificationsRead"
      >
        全部已读
      </button>
    </div>

    <div v-if="notifications.length" class="user-notice__list" role="list">
      <article
        v-for="item in notifications"
        :key="item.id"
        class="user-notice__item"
        :class="{ 'is-read': item.read }"
        :data-tone="item.tone || 'brand'"
        role="listitem"
      >
        <span class="user-notice__icon" aria-hidden="true"><LumaIcon :name="iconFor(item.tone)" /></span>
        <button class="user-notice__body" type="button" :aria-label="`标记已读：${item.title}`" @click="markNotificationRead(item.id)">
          <b>{{ item.title }}</b>
          <span v-if="item.message">{{ item.message }}</span>
          <small>{{ item.time || "刚刚" }}</small>
        </button>
        <button class="user-notice__close" type="button" aria-label="删除通知" @click="dismissNotification(item.id)">
          <LumaIcon name="x" />
        </button>
      </article>
    </div>
    <div v-else class="user-notice__empty">
      <LumaIcon name="bell" />
      <span>暂无通知，新的动态会出现在这里。</span>
    </div>
  </section>
</template>
