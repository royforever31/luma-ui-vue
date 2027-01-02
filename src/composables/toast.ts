import { reactive, readonly, type DeepReadonly } from "vue";

export type Tone = "brand" | "blue" | "green" | "gold" | "red" | "pink" | "neutral";

export interface ToastAction {
  label: string;
  onClick?: () => void;
}
export interface ToastOptions {
  title?: string;
  message?: string;
  tone?: Tone;
  duration?: number;
  action?: ToastAction;
}

export interface ToastItem {
  id: number;
  title: string;
  message: string;
  tone: Tone;
  leaving: boolean;
  action?: ToastAction;
}

export const TOAST_ICONS: Record<string, string> = {
  brand: "sparkles",
  blue: "info",
  green: "check-circle",
  gold: "sparkles",
  red: "alert-triangle",
  pink: "info",
  neutral: "info"
};

let nextId = 1;
const items = reactive<ToastItem[]>([]);

export function showToast(options: ToastOptions = {}): number {
  const id = nextId++;
  const toast: ToastItem = {
    id,
    title: options.title || "操作完成",
    message: options.message || "",
    tone: options.tone || "brand",
    leaving: false,
    action: options.action
  };
  while (items.length >= 4) items.shift();
  items.push(toast);
  window.setTimeout(() => dismissToast(id), options.duration || 4200);
  return id;
}

export function dismissToast(id: number): void {
  const target = items.find((item) => item.id === id);
  if (!target || target.leaving) return;
  target.leaving = true;
  window.setTimeout(() => {
    const idx = items.findIndex((item) => item.id === id);
    if (idx >= 0) items.splice(idx, 1);
  }, 210);
}

export interface ToastStore {
  toasts: DeepReadonly<ToastItem[]>;
  showToast: typeof showToast;
  dismissToast: typeof dismissToast;
  icons: Record<string, string>;
}

export function useToast(): ToastStore {
  return { toasts: readonly(items), showToast, dismissToast, icons: TOAST_ICONS };
}
