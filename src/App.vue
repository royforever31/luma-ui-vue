<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from "vue";
import { RouterView, useRoute, useRouter } from "vue-router";
import AppTopbar from "@/components/layout/AppTopbar.vue";
import PageLoader from "@/components/layout/PageLoader.vue";
import ToastHost from "@/components/feedback/ToastHost.vue";
import { showToast } from "@/composables/toast";

const route = useRoute();
const router = useRouter();
const toastTones = ["brand", "blue", "green", "gold", "red", "pink", "neutral"] as const;
type ToastTone = typeof toastTones[number];

function asTone(value: string | null): ToastTone {
  return toastTones.includes(value as ToastTone) ? (value as ToastTone) : "brand";
}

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
  document.body.dataset.page = (route.meta.page as string) || "home";
});
onBeforeUnmount(() => {
  document.removeEventListener("click", handleClick);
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
</template>
