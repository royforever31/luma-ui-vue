<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaSegmented from "../ui/LumaSegmented.vue";
import { clickOutside } from "@/directives/clickOutside";
import { useTheme } from "@/composables/theme";
import { showToast } from "@/composables/toast";

const props = withDefaults(defineProps<{
  variant?: "side" | "settings" | "avatar" | "topnav";
}>(), { variant: "avatar" });

const { state, schemes, applyPrimary, applyTheme } = useTheme();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const up = computed(() => props.variant === "side" || props.variant === "settings");
const themeOptions = [
  { value: "light", label: "浅色", icon: "sun" },
  { value: "dark", label: "深色", icon: "moon" },
  { value: "system", label: "系统", icon: "monitor" }
];
const pref = computed({
  get: () => state.pref,
  set: (value: string) => applyTheme(value)
});

const actions = [
  { key: "profile", label: "个人资料", icon: "user", title: "个人资料", message: "演示环境：打开个人资料面板，查看姓名、头像与联系方式。", tone: "brand" },
  { key: "settings", label: "偏好设置", icon: "settings", meta: "设置", title: "偏好设置", message: "演示环境：打开设置页，可调整外观、通知与工作节奏。", tone: "brand" },
  { key: "security", label: "账号与安全", icon: "shield", title: "账号与安全", message: "演示环境：管理登录设备、二次验证与密码。", tone: "blue" },
  { key: "help", label: "帮助中心", icon: "help-circle", title: "帮助中心", message: "演示环境：打开使用指南与常见问题。", tone: "neutral" }
] as const;

function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function runAction(action: typeof actions[number] | { label: "退出登录"; icon: "log-out"; title: string; message: string; tone: "red" }) {
  showToast({ title: action.title, message: action.message, tone: action.tone as "brand" | "blue" | "neutral" | "red" });
  close();
  root.value?.querySelector<HTMLElement>(".user-trigger, .user-avatar-trigger")?.focus();
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>(".user-trigger, .user-avatar-trigger")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div
    ref="root"
    v-click-outside="close"
    class="user-menu-wrap"
    :class="[up ? 'user-menu-wrap--up' : 'user-menu-wrap--end', { 'is-open': open }]"
  >
    <button
      v-if="variant === 'side' || variant === 'settings'"
      class="side-user user-trigger"
      :class="{ 'settings-user': variant === 'settings' }"
      type="button"
      aria-haspopup="dialog"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
    >
      <span class="avatar avatar--round avatar--solid" data-tone="brand">林</span>
      <span class="side-user__body"><b>林夏</b><span>工作区管理员</span></span>
      <LumaIcon :name="open ? 'chevron-down' : 'chevron-up'" />
    </button>
    <button
      v-else-if="variant === 'topnav'"
      class="topnav-user user-trigger"
      type="button"
      aria-haspopup="dialog"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
    >
      <span class="avatar avatar--round avatar--solid" data-tone="brand">林</span>
      <b>林夏</b>
      <LumaIcon name="chevron-down" />
    </button>
    <button
      v-else
      class="user-avatar-trigger"
      type="button"
      aria-label="打开用户菜单"
      aria-haspopup="dialog"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
    >
      <span class="avatar avatar--round avatar--solid" data-tone="brand">林</span>
    </button>

    <div v-if="open" class="user-menu" role="dialog" aria-label="用户菜单">
      <div class="user-menu__profile">
        <span class="avatar avatar--round avatar--solid" data-tone="brand">林</span>
        <div>
          <b>林夏</b>
          <span>工作区管理员</span>
          <small>linxia@luma.app</small>
        </div>
      </div>
      <div class="user-menu__section">
        <div class="user-menu__label">显示模式</div>
        <LumaSegmented v-model="pref" :options="themeOptions" fill aria-label="显示模式" class="user-menu__theme" />
      </div>
      <div class="user-menu__section">
        <div class="user-menu__label">主色方案</div>
        <div class="user-menu__colors" role="radiogroup" aria-label="主色方案">
          <button
            v-for="item in schemes"
            :key="item.key"
            class="user-color-option"
            :class="{ 'is-active': item.key === state.primary }"
            type="button"
            role="radio"
            :aria-checked="item.key === state.primary ? 'true' : 'false'"
            :aria-label="`主色方案：${item.name}`"
            :title="item.name"
            @click="applyPrimary(item.key)"
          >
            <span :style="{ '--sw': `linear-gradient(135deg, ${item.shades[4]}, ${item.shades[6]})` }" aria-hidden="true"></span>
          </button>
        </div>
      </div>
      <button
        v-for="action in actions"
        :key="action.key"
        class="menu__item"
        type="button"
        @click="runAction(action)"
      >
        <LumaIcon :name="action.icon" />{{ action.label }}<span v-if="'meta' in action" class="menu__meta">{{ action.meta }}</span>
      </button>
      <div class="menu__sep"></div>
      <button class="menu__item menu__item--danger" type="button" @click="runAction({ label: '退出登录', icon: 'log-out', title: '已退出演示账号', message: '演示环境：这里会结束当前会话并返回登录页。', tone: 'red' })">
        <LumaIcon name="log-out" />退出登录
      </button>
    </div>
  </div>
</template>
