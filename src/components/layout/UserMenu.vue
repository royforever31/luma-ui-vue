<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaSegmented from "../ui/LumaSegmented.vue";
import { clickOutside } from "@/directives/clickOutside";
import { useTheme } from "@/composables/theme";
import { useNotifications } from "@/composables/notification";
import { showToast } from "@/composables/toast";
import { useRouter } from "vue-router";

const { state, schemes, applyPrimary, applyTheme } = useTheme();
const { unreadCount } = useNotifications();
const router = useRouter();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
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

const unreadLabel = computed(() => unreadCount.value > 9 ? "9+" : String(unreadCount.value));

function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function runAction(action: typeof actions[number] | { label: "退出登录"; icon: "log-out"; title: string; message: string; tone: "red" }) {
  showToast({ title: action.title, message: action.message, tone: action.tone as "brand" | "blue" | "neutral" | "red" });
  close();
  root.value?.querySelector<HTMLElement>(".user-trigger")?.focus();
}
function openNotifications() {
  close();
  void router?.push({ path: "/templates", query: { template: "notifications" } });
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>(".user-trigger")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div
    ref="root"
    v-click-outside="close"
    class="user-menu-wrap user-menu-wrap--up"
    :class="{ 'is-open': open }"
  >
    <button
      class="side-user user-trigger"
      type="button"
      aria-haspopup="dialog"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-label="`打开用户菜单${unreadCount ? `，${unreadCount} 条未读通知` : ''}`"
      @click="toggle"
    >
      <span class="side-user__avatar">
        <span class="avatar avatar--round avatar--solid" data-tone="brand">林</span>
        <i v-if="unreadCount" class="side-user__dot" aria-hidden="true">{{ unreadLabel }}</i>
      </span>
      <span class="side-user__body"><b>林夏</b><span>工作区管理员</span></span>
      <LumaIcon :name="open ? 'chevron-down' : 'chevron-up'" />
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

      <button class="menu__item user-menu__notice" type="button" @click="openNotifications">
        <LumaIcon name="bell" />通知
        <span class="user-menu__notice-count" :class="{ 'is-zero': !unreadCount }" :aria-label="`${unreadCount} 条未读通知`">{{ unreadLabel }}</span>
        <LumaIcon class="user-menu__notice-arrow" name="arrow-right" />
      </button>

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
