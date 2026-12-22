<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import LumaSegmented from "../ui/LumaSegmented.vue";
import { clickOutside } from "@/directives/clickOutside";
import { useTheme } from "@/composables/theme";

const { state, schemes, applyPrimary, applyTheme, toggleTheme, currentScheme } = useTheme();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const scheme = computed(currentScheme);
const themeOptions = [
  { value: "light", label: "浅色", icon: "sun" },
  { value: "dark", label: "深色", icon: "moon" },
  { value: "system", label: "系统", icon: "monitor" }
];
const pref = computed({
  get: () => state.pref,
  set: (value: string) => applyTheme(value)
});

function close() { open.value = false; }
function toggle() { open.value = !open.value; }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>(".appearance-trigger")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div class="appearance-controls">
    <div ref="root" v-click-outside="close" class="dropdown dropdown--end appearance" :class="{ 'is-open': open }">
      <button
        class="appearance-trigger"
        type="button"
        aria-haspopup="dialog"
        :aria-expanded="open ? 'true' : 'false'"
        aria-label="外观设置：主色方案与显示模式"
        @click="toggle"
      >
        <span class="appearance-dot" :style="{ background: `linear-gradient(135deg, ${scheme.shades[4]}, ${scheme.shades[6]})` }" aria-hidden="true"></span>
        <span class="appearance-label"><span class="appearance-caption">当前主色</span><b>{{ scheme.name }}</b></span>
        <LumaIcon name="chevron-down" />
      </button>
      <div v-if="open" class="menu appearance-menu" role="dialog" aria-label="外观设置">
        <div class="appearance-section">
          <div class="appearance-head"><span>主色方案</span><span>点击即时切换</span></div>
          <div class="primary-options" role="radiogroup" aria-label="主色方案">
            <button
              v-for="item in schemes"
              :key="item.key"
              class="primary-option"
              :class="{ 'is-active': item.key === state.primary }"
              type="button"
              role="radio"
              :aria-checked="item.key === state.primary ? 'true' : 'false'"
              :aria-label="`主色方案：${item.name}`"
              @click="applyPrimary(item.key)"
            >
              <span class="primary-swatch" :style="{ '--sw': `linear-gradient(135deg, ${item.shades[4]}, ${item.shades[6]})` }" aria-hidden="true"></span>
              <span class="primary-option__text"><b>{{ item.name }}</b><small>{{ item.note }}</small></span>
              <LumaIcon class="primary-option__check" name="check" />
            </button>
          </div>
        </div>
        <div class="appearance-sep"></div>
        <div class="appearance-section">
          <div class="appearance-head"><span>显示模式</span><span>自动保存</span></div>
          <LumaSegmented v-model="pref" :options="themeOptions" fill aria-label="显示模式" class="theme-options" />
        </div>
        <div class="appearance-foot">设置会保存在本地，并在页面跳转时自动保留。</div>
      </div>
    </div>
    <button
      class="icon-btn icon-btn--surface appearance-quick"
      type="button"
      :aria-label="state.theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'"
      @click="toggleTheme"
    >
      <LumaIcon :name="state.theme === 'dark' ? 'sun' : 'moon'" />
    </button>
  </div>
</template>
