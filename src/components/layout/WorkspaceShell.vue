<script setup lang="ts">
import LumaIcon from "@/components/ui/LumaIcon.vue";
import UserMenu from "./UserMenu.vue";
import { showToast } from "@/composables/toast";

interface ShellNavItem {
  key: string;
  label: string;
  icon: string;
  badge?: string;
}

withDefaults(defineProps<{
  active: string;
  kicker?: string;
  title?: string;
  titleIcon?: string;
  searchPlaceholder?: string;
  contentClass?: string;
}>(), {
  kicker: "",
  title: "",
  titleIcon: "",
  searchPlaceholder: "",
  contentClass: ""
});

const navGroups: Array<{ label: string; items: ShellNavItem[] }> = [
  {
    label: "工作台",
    items: [
      { key: "dashboard", label: "数据总览", icon: "grid" },
      { key: "analytics", label: "数据分析", icon: "chart" },
      { key: "assets", label: "素材库", icon: "layers", badge: "121" },
      { key: "calendar", label: "发布计划", icon: "calendar" },
      { key: "projects", label: "项目", icon: "folder" }
    ]
  },
  {
    label: "协作",
    items: [
      { key: "team", label: "团队与权限", icon: "users" },
      { key: "settings", label: "工作区设置", icon: "settings" },
      { key: "billing", label: "账单与套餐", icon: "card" },
      { key: "security", label: "账号与安全", icon: "shield" }
    ]
  }
];

function openCommand() {
  window.dispatchEvent(new CustomEvent("luma:open-command"));
}

function onNav(item: ShellNavItem, active: string) {
  if (item.key === active) return;
  showToast({
    title: `演示环境：打开「${item.label}」`,
    message: "6 套布局共用同一工作区导航，可在下方切换不同页面示例。",
    tone: "neutral"
  });
}
</script>

<template>
  <div class="app app--workspace" :data-shell-active="active">
    <aside class="app-side" aria-label="工作区导航">
      <div class="brand">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
        </span>
        <span class="brand-word">Luma<small>运营台</small></span>
      </div>

      <button class="ws-switch" type="button" data-toast-title="切换工作区" data-toast-message="演示环境：这里可以在不同工作区之间切换。" data-toast-tone="brand">
        <span class="ws-switch__logo" aria-hidden="true">春</span>
        <span class="ws-switch__body"><b>春日气泡水</b><span>增长工作区 · 12 位成员</span></span>
        <LumaIcon name="chevron-down" />
      </button>

      <nav class="side-nav" aria-label="工作区模块">
        <template v-for="group in navGroups" :key="group.label">
          <span class="side-nav__label">{{ group.label }}</span>
          <button
            v-for="item in group.items"
            :key="item.key"
            class="side-link"
            :class="{ 'is-active': item.key === active }"
            type="button"
            :aria-current="item.key === active ? 'page' : undefined"
            @click="onNav(item, active)"
          >
            <LumaIcon :name="item.icon" />{{ item.label }}
            <span v-if="item.badge" class="side-badge">{{ item.badge }}</span>
          </button>
        </template>
      </nav>

      <div class="side-plan">
        <div class="side-plan__row"><LumaIcon name="sparkles" />本月额度<b>72%</b></div>
        <div class="progress" data-tone="brand" role="progressbar" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" aria-label="本月额度使用">
          <span class="progress__bar" style="width:72%"></span>
        </div>
        <p>已用 18.2 万 / 25 万次曝光</p>
        <button class="btn btn--outline btn--block" type="button" data-toast-title="升级套餐" data-toast-message="演示环境：这里会打开套餐对比。" data-toast-tone="brand">升级套餐</button>
      </div>

      <UserMenu />
    </aside>

    <div class="app-main">
      <header class="app-top">
        <div class="app-top__hello">
          <span class="app-mobile-brand">
            <span class="brand-mark brand-mark--sm" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"/><path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>
            </span>Luma
          </span>
          <span v-if="kicker" class="app-kicker">{{ kicker }}</span>
          <h3>
            <slot name="title">{{ title }}</slot>
            <LumaIcon v-if="titleIcon" :name="titleIcon" />
          </h3>
        </div>
        <div class="app-top__right">
          <button v-if="searchPlaceholder" class="app-search" type="button" aria-label="搜索工作区内容" @click="openCommand">
            <LumaIcon name="search" /><span>{{ searchPlaceholder }}</span><span class="kbd">⌘K</span>
          </button>
          <slot name="actions" />
        </div>
      </header>

      <div class="app-content" :class="contentClass">
        <slot />
      </div>
    </div>
  </div>
</template>
