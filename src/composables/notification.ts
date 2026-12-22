import { reactive, readonly } from "vue";

export interface NotificationItem {
  id: number;
  title: string;
  message?: string;
  tone?: "brand" | "blue" | "green" | "gold" | "red" | "neutral";
  time?: string;
  read?: boolean;
  persistent?: boolean;
}

const items = reactive<NotificationItem[]>([]);
let nextId = 1;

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
export function useNotifications() {
  return {
    notifications: readonly(items),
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
