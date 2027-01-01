import { computed, reactive, readonly, type ComputedRef, type DeepReadonly } from "vue";

export interface NotificationItem {
  id: number;
  title: string;
  message?: string;
  tone?: "brand" | "blue" | "green" | "gold" | "red" | "neutral";
  time?: string;
  read?: boolean;
  persistent?: boolean;
}

const items = reactive<NotificationItem[]>([
  {
    id: 1,
    title: "投放计划已通过审核",
    message: "「夏日气泡水 · 15s 种草」已通过审核，将于今日 09:30 开始投放。",
    tone: "green",
    time: "2 分钟前",
    read: false
  },
  {
    id: 2,
    title: "周予在素材中提到了你",
    message: "「通勤包里有什么 · 开箱」的封面还需要你确认。",
    tone: "brand",
    time: "18 分钟前",
    read: false
  },
  {
    id: 3,
    title: "本周预算已使用 80%",
    message: "按当前消耗速度，预计 4 小时后预算耗尽。",
    tone: "gold",
    time: "1 小时前",
    read: false
  }
]);
let nextId = 4;

export const unreadNotificationCount = computed(() => items.filter((item) => !item.read).length);

export function showNotification(options: Omit<NotificationItem, "id">): number {
  const id = nextId++;
  items.unshift({ id, read: false, time: options.time || "刚刚", ...options });
  return id;
}
export function dismissNotification(id: number): void {
  const index = items.findIndex((item) => item.id === id);
  if (index >= 0) items.splice(index, 1);
}
export function markNotificationRead(id: number): void {
  const item = items.find((entry) => entry.id === id);
  if (item) item.read = true;
}
export function markAllNotificationsRead(): void {
  items.forEach((item) => { item.read = true; });
}
export function clearNotifications(): void {
  items.splice(0, items.length);
}
export interface NotificationsStore {
  notifications: DeepReadonly<NotificationItem[]>;
  unreadCount: ComputedRef<number>;
  showNotification: typeof showNotification;
  dismissNotification: typeof dismissNotification;
  markNotificationRead: typeof markNotificationRead;
  markAllNotificationsRead: typeof markAllNotificationsRead;
  clearNotifications: typeof clearNotifications;
}

export function useNotifications(): NotificationsStore {
  return {
    notifications: readonly(items),
    unreadCount: unreadNotificationCount,
    showNotification,
    dismissNotification,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications
  };
}
if (typeof window !== "undefined") {
  (window as unknown as { LumaNotify?: typeof showNotification }).LumaNotify = showNotification;
}
