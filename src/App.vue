<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { RouterView, useRoute, useRouter } from "vue-router";
import AppTopbar from "@/components/layout/AppTopbar.vue";
import PageLoader from "@/components/layout/PageLoader.vue";
import ToastHost from "@/components/feedback/ToastHost.vue";
import NotificationHost from "@/components/feedback/NotificationHost.vue";
import LumaCommandPalette, { type CommandItem } from "@/components/overlay/LumaCommandPalette.vue";
import { applyPrimary, applyTheme, toggleTheme, useTheme } from "@/composables/theme";
import { showToast } from "@/composables/toast";
import { showNotification } from "@/composables/notification";

const route = useRoute();
const router = useRouter();
const { state } = useTheme();
const commandOpen = ref(false);
const commands: CommandItem[] = [
  { id: "home", label: "总览", description: "品牌 Hero、设计原则与板块入口", icon: "sparkles", group: "页面", shortcut: "G H", keywords: "home index 首页" },
  { id: "foundations", label: "设计基础", description: "色彩、字体、间距、动效、图标与无障碍", icon: "ruler", group: "页面", shortcut: "G F", keywords: "foundations token 基础" },
  { id: "components", label: "组件库", description: "9 大分类组件与交互演示", icon: "layers", group: "页面", shortcut: "G C", keywords: "components 组件" },
  { id: "layouts", label: "页面布局", description: "6 套完整业务布局模板", icon: "layout", group: "页面", shortcut: "G L", keywords: "layouts 布局" },
  { id: "templates", label: "更多页面模板", description: "CRUD、向导、报表、日历、看板等 12+ 模板", icon: "box", group: "页面", keywords: "templates 模板" },
  { id: "sec-buttons", label: "组件 · 按钮 Button", description: "按钮、图标按钮、按钮组、分裂菜单", icon: "mouse-pointer", group: "组件分类", keywords: "button 按钮" },
  { id: "sec-forms", label: "组件 · 表单输入 Form", description: "输入框、选择器、日期时间与上传", icon: "edit", group: "组件分类", keywords: "form input 表单" },
  { id: "sec-data", label: "组件 · 数据展示 Data", description: "KPI、扩展指标卡、数据表格、分页", icon: "chart", group: "组件分类", keywords: "data table kpi 数据" },
  { id: "sec-overlays", label: "组件 · 浮层与弹窗", description: "Dropdown、Modal、Drawer、Popconfirm", icon: "layers", group: "组件分类", keywords: "overlay modal drawer 弹窗" },
  { id: "theme-dark", label: "切换深色模式", description: "在浅色与深色主题间快速切换", icon: "moon", group: "快捷操作", keywords: "dark theme 深色" },
  { id: "theme-light", label: "切换浅色模式", description: "使用明亮柔和的纸白主题", icon: "sun", group: "快捷操作", keywords: "light theme 浅色" },
  { id: "notify", label: "发送示例通知", description: "在右上角弹出持久通知", icon: "bell", group: "快捷操作", keywords: "notification toast 通知" },
  { id: "toast", label: "发送示例 Toast", description: "在右上角弹出轻提示", icon: "zap", group: "快捷操作", keywords: "toast 提示" }
];
const toastTones = ["brand", "blue", "green", "gold", "red", "pink", "neutral"] as const;
type ToastTone = typeof toastTones[number];

function asTone(value: string | null): ToastTone {
  return toastTones.includes(value as ToastTone) ? (value as ToastTone) : "brand";
}

function runCommand(command: CommandItem) {
  if (command.id === "theme-dark" || command.id === "theme-light") { applyTheme(command.id === "theme-dark" ? "dark" : "light"); return; }
  if (command.id === "notify") { showNotification({ title: "这是一条持久通知", message: "通知会停留在右上角，点击标记已读或手动关闭。", tone: "brand" }); return; }
  if (command.id === "toast") { showToast({ title: "命令已执行", message: "通过命令面板触发的轻提示。", tone: "brand" }); return; }
  const sectionMap: Record<string, string> = { "sec-buttons": "buttons", "sec-forms": "forms", "sec-data": "data", "sec-overlays": "overlays" };
  if (sectionMap[command.id]) {
    router.push({ path: "/components", hash: `#${sectionMap[command.id]}` });
    return;
  }
  router.push(`/${command.id === "home" ? "" : command.id}`);
}

function onGlobalKeydown(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    commandOpen.value = !commandOpen.value;
  }
}
function onOpenCommand() { commandOpen.value = true; }

function fallbackCopy(text: string): boolean {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch { return false; }
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(text); return true; } catch { return fallbackCopy(text); }
  }
  return fallbackCopy(text);
}

function handleClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null;
  if (!target || !target.closest) return;

  const toastTrigger = target.closest<HTMLElement>("[data-toast-title], [data-toast-message]");
  if (toastTrigger) {
    const anchor = toastTrigger.closest("a");
    if (anchor && anchor.getAttribute("href") && anchor.getAttribute("href") !== "#") { /* allow navigation */ }
    else {
      event.preventDefault();
      showToast({
        title: toastTrigger.getAttribute("data-toast-title") || "操作完成",
        message: toastTrigger.getAttribute("data-toast-message") || "",
        tone: asTone(toastTrigger.getAttribute("data-toast-tone"))
      });
      return;
    }
  }

  const copyTrigger = target.closest<HTMLElement>("[data-copy]");
  if (copyTrigger) {
    let value = copyTrigger.getAttribute("data-copy") || "";
    if (value === "") {
      const selector = copyTrigger.getAttribute("data-copy-target");
      const el = selector ? document.querySelector(selector) : null;
      value = el ? (el.textContent || "").trim() : (copyTrigger.textContent || "").trim();
    }
    event.preventDefault();
    copyText(value).then((ok) => {
      if (!ok) {
        showToast({ title: "复制失败", message: "当前浏览器限制了剪贴板访问，请手动复制。", tone: "red" });
        return;
      }
      copyTrigger.classList.add("is-copied");
      const label = copyTrigger.querySelector<HTMLElement>(".js-copy-label");
      if (label) {
        const original = label.getAttribute("data-original-label") || label.textContent || "";
        label.setAttribute("data-original-label", original);
        label.textContent = "已复制";
      }
      window.setTimeout(() => {
        copyTrigger.classList.remove("is-copied");
        if (label) label.textContent = label.getAttribute("data-original-label") || label.textContent;
      }, 1400);
      const preview = value.length > 42 ? `${value.slice(0, 42)}…` : value;
      showToast({
        title: "已复制到剪贴板",
        message: preview,
        tone: copyTrigger.closest(".swatch") ? asTone(copyTrigger.getAttribute("data-tone")) : "green",
        duration: 2400
      });
    });
    return;
  }

  const motionPlay = target.closest<HTMLElement>("[data-motion-play]");
  if (motionPlay) {
    const panel = motionPlay.closest(".f-panel") || motionPlay.parentElement;
    const demo = panel?.querySelector<HTMLElement>("[data-motion-demo]");
    if (demo) {
      demo.classList.remove("is-playing");
      void demo.offsetWidth;
      demo.classList.add("is-playing");
      window.setTimeout(() => demo.classList.remove("is-playing"), 900);
    }
    return;
  }

  const anchor = target.closest<HTMLAnchorElement>("a[href]");
  if (anchor && (!anchor.target || anchor.target === "_self") && !anchor.hasAttribute("download") && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    const href = anchor.getAttribute("href") || "";
    if (href.startsWith("/") && !href.startsWith("//") && !anchor.classList.contains("skip-link")) {
      event.preventDefault();
      router.push(href);
    }
  }
}

onMounted(() => {
  document.addEventListener("click", handleClick);
  document.addEventListener("keydown", onGlobalKeydown);
  window.addEventListener("luma:open-command", onOpenCommand);
  document.body.dataset.page = (route.meta.page as string) || "home";
});
onBeforeUnmount(() => {
  document.removeEventListener("click", handleClick);
  document.removeEventListener("keydown", onGlobalKeydown);
  window.removeEventListener("luma:open-command", onOpenCommand);
});
watch(() => route.fullPath, () => {
  document.querySelectorAll<HTMLElement>(".user-menu-wrap.is-open").forEach((item) => item.classList.remove("is-open"));
});
</script>

<template>
  <PageLoader />
  <a class="skip-link" href="#main">跳到主要内容</a>
  <AppTopbar />
  <RouterView v-slot="{ Component }">
    <component :is="Component" />
  </RouterView>
  <ToastHost />
  <NotificationHost />
  <LumaCommandPalette v-model:open="commandOpen" :commands="commands" @select="runCommand" />
</template>
