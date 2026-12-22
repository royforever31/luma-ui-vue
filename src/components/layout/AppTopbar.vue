<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import LumaIcon from "../ui/LumaIcon.vue";
import AppearanceMenu from "./AppearanceMenu.vue";

const route = useRoute();
const scrolled = ref(false);
function onScroll() { scrolled.value = window.scrollY > 8; }
onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));

const links = [
  { to: "/", label: "总览", icon: "sparkles", match: "home" },
  { to: "/foundations", label: "设计基础", icon: "ruler", match: "foundations" },
  { to: "/components", label: "组件库", icon: "layers", match: "components" },
  { to: "/layouts", label: "页面布局", icon: "layout", match: "layouts" },
  { to: "/templates", label: "模板库", icon: "box", match: "templates" }
];
function active(match: string) { return route.name === match || (match === "home" && route.name === "home"); }
function openCommand() { window.dispatchEvent(new CustomEvent("luma:open-command")); }
</script>

<template>
  <header class="topbar" :class="{ 'is-scrolled': scrolled }">
    <div class="topbar__inner">
      <RouterLink class="brand" to="/" aria-label="Luma 设计系统首页">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
            <path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"></path>
            <path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"></path>
            <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"></circle>
          </svg>
        </span>
        <span class="brand-word">Luma<small>柔光渐层</small></span>
      </RouterLink>
      <nav class="mainnav" aria-label="主导航">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          class="mainnav__link"
          :class="{ 'is-active': active(link.match) }"
          :to="link.to"
          :aria-current="active(link.match) ? 'page' : undefined"
        >
          <LumaIcon :name="link.icon" />{{ link.label }}
        </RouterLink>
      </nav>
      <div class="topbar__right">
        <button class="icon-btn icon-btn--surface topbar__search-trigger" type="button" aria-label="搜索页面与组件" data-tip="搜索 ⌘K" @click="openCommand"><LumaIcon name="search" /></button>
        <AppearanceMenu />
        <span class="topbar__version"><i></i>v1.0 · 柔光渐层</span>
        <RouterLink class="btn btn--outline btn--sm topbar__cta" to="/layouts">
          <LumaIcon name="play" />实景预览
        </RouterLink>
      </div>
    </div>
  </header>
</template>
