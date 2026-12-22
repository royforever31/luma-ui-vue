import { reactive, readonly } from "vue";

export interface PrimaryScheme {
  key: string;
  name: string;
  note: string;
  hex: string;
  shades: string[];
}

export const PRIMARY_SCHEMES: PrimaryScheme[] = [
  { key: "teal", name: "松石青", note: "清透 · 数据感", hex: "#0F7B84", shades: ["#ECF9FA", "#D3F3F5", "#A9E8EC", "#72D5DC", "#3AB8C2", "#16929D", "#0F7B84", "#0C626A", "#0C4E55", "#0B3E44"] },
  { key: "terracotta", name: "赤陶橘", note: "温暖 · 有质感", hex: "#B45332", shades: ["#FCF4F0", "#F9E5DC", "#F2C9B9", "#E7A48A", "#D98161", "#C96743", "#B45332", "#934027", "#74331F", "#5A2819"] },
  { key: "ocean", name: "深海蓝", note: "沉稳 · 专业", hex: "#2F5F8F", shades: ["#EFF4FA", "#DCE8F4", "#BDD3E9", "#92B5D8", "#6795C1", "#4A7CAC", "#2F5F8F", "#274D75", "#203E5E", "#1A324B"] },
  { key: "moss", name: "苔原绿", note: "自然 · 沉静", hex: "#5C7A36", shades: ["#F6F8F0", "#EBF1DF", "#D7E2C1", "#B8CB97", "#95B06B", "#76954A", "#5C7A36", "#495F2C", "#3A4C25", "#2E3D1F"] },
  { key: "graphite", name: "石墨黑", note: "克制 · 高级", hex: "#42495C", shades: ["#F6F7F9", "#EAECF0", "#D5D8E0", "#B4B9C6", "#8D93A5", "#6A7185", "#42495C", "#343A4B", "#292E3D", "#1F2330"] },
  { key: "violet", name: "月光紫", note: "经典 · 柔幻", hex: "#6C5CE0", shades: ["#F5F3FE", "#ECE8FD", "#D9D2FB", "#BBAEF7", "#9988F3", "#7D6CF2", "#6C5CE0", "#5848CC", "#4738AB", "#372B85"] }
];

export type ThemePref = "light" | "dark" | "system";
const PRIMARY_KEYS = PRIMARY_SCHEMES.map((item) => item.key);
const DEFAULT_PRIMARY = "teal";

function schemeByKey(key: string | null): PrimaryScheme | null {
  return PRIMARY_SCHEMES.find((item) => item.key === key) ?? null;
}

function resolveTheme(pref: ThemePref): "light" | "dark" {
  if (pref === "light" || pref === "dark") return pref;
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

function readStore(key: string): string | null {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function writeStore(key: string, value: string): void {
  try { window.localStorage.setItem(key, value); } catch { /* ignore */ }
}

interface ThemeState {
  primary: string;
  pref: ThemePref;
  theme: "light" | "dark";
  initialized: boolean;
}

const state = reactive<ThemeState>({
  primary: DEFAULT_PRIMARY,
  pref: "system",
  theme: "light",
  initialized: false
});

let mediaQuery: MediaQueryList | null = null;
let mediaHandler: (() => void) | null = null;

function syncUrl(): void {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("theme", state.pref);
    url.searchParams.set("primary", state.primary);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  } catch { /* ignore */ }
}

function applyThemeAttributes(): void {
  const root = document.documentElement;
  root.setAttribute("data-primary", state.primary);
  root.setAttribute("data-theme-pref", state.pref);
  root.setAttribute("data-theme", state.theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", state.theme === "dark" ? "#0D0F1B" : "#F5F5FC");
}

export function initTheme(): void {
  if (state.initialized) return;
  const root = document.documentElement;
  const storedPrimary = readStore("luma-primary");
  const attrPrimary = root.getAttribute("data-primary");
  const primary = schemeByKey(attrPrimary) ? attrPrimary! : schemeByKey(storedPrimary) ? storedPrimary! : DEFAULT_PRIMARY;
  const prefRaw = root.getAttribute("data-theme-pref") || readStore("luma-theme") || "system";
  const pref: ThemePref = prefRaw === "light" || prefRaw === "dark" || prefRaw === "system" ? prefRaw : "system";
  state.primary = primary;
  state.pref = pref;
  state.theme = pref === "system" ? resolveTheme("system") : pref;
  applyThemeAttributes();
  writeStore("luma-primary", state.primary);
  writeStore("luma-theme", state.pref);
  syncUrl();

  try {
    mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaHandler = () => {
      if (state.pref !== "system") return;
      state.theme = resolveTheme("system");
      applyThemeAttributes();
    };
    mediaQuery.addEventListener("change", mediaHandler);
  } catch { /* ignore */ }

  state.initialized = true;
}

export function applyPrimary(key: string): void {
  if (!PRIMARY_KEYS.includes(key)) return;
  state.primary = key;
  writeStore("luma-primary", key);
  applyThemeAttributes();
  syncUrl();
}

export function applyTheme(pref: string): void {
  if (pref !== "light" && pref !== "dark" && pref !== "system") return;
  state.pref = pref;
  state.theme = pref === "system" ? resolveTheme("system") : pref;
  writeStore("luma-theme", pref);
  applyThemeAttributes();
  syncUrl();
}

export function toggleTheme(): void {
  applyTheme(state.theme === "dark" ? "light" : "dark");
}

export function currentScheme(): PrimaryScheme {
  return schemeByKey(state.primary) ?? PRIMARY_SCHEMES[0];
}

export function useTheme() {
  return {
    state: readonly(state),
    schemes: PRIMARY_SCHEMES,
    applyPrimary,
    applyTheme,
    toggleTheme,
    currentScheme
  };
}

if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    try {
      const params = new URLSearchParams(window.location.search);
      const p = params.get("primary");
      const t = params.get("theme");
      if (p && PRIMARY_KEYS.includes(p) && p !== state.primary) applyPrimary(p);
      if (t && (t === "light" || t === "dark" || t === "system") && t !== state.pref) applyTheme(t);
    } catch { /* ignore */ }
  });
}
