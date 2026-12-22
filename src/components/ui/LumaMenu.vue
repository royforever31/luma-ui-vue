<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "./LumaIcon.vue";

export interface MenuItem {
  key: string;
  label: string;
  icon?: string;
  badge?: string | number;
  children?: MenuItem[];
  disabled?: boolean;
}
export interface MenuGroup {
  label?: string;
  items: MenuItem[];
}

withDefaults(defineProps<{
  groups: MenuGroup[];
  modelValue?: string;
  collapsed?: boolean;
  ariaLabel?: string;
}>(), { collapsed: false, ariaLabel: "侧边导航" });
const emit = defineEmits<{ "update:modelValue": [key: string]; select: [item: MenuItem] }>();
const expanded = ref<Record<string, boolean>>({});

function toggleExpanded(item: MenuItem) {
  expanded.value[item.key] = !expanded.value[item.key];
}
function select(item: MenuItem) {
  if (item.disabled) return;
  if (item.children?.length) { toggleExpanded(item); return; }
  emit("update:modelValue", item.key);
  emit("select", item);
}
function isActive(item: MenuItem) {
  return item.key === (arguments.length ? "" : "");
}
</script>

<template>
  <nav class="side-nav luma-menu" :class="{ 'luma-menu--collapsed': collapsed }" :aria-label="ariaLabel">
    <template v-for="(group, groupIndex) in groups" :key="groupIndex">
      <span v-if="group.label" class="side-nav__label">{{ group.label }}</span>
      <template v-for="item in group.items" :key="item.key">
        <button
          class="side-link luma-menu__item"
          :class="{ 'is-active': item.key === modelValue, 'has-children': !!item.children?.length, 'is-disabled': item.disabled }"
          type="button"
          :aria-current="item.key === modelValue ? 'page' : undefined"
          :aria-expanded="item.children?.length ? (!!expanded[item.key] ? 'true' : 'false') : undefined"
          :disabled="item.disabled"
          @click="select(item)"
        >
          <LumaIcon v-if="item.icon" :name="item.icon" />
          <span v-if="!collapsed" class="luma-menu__label">{{ item.label }}</span>
          <span v-if="item.badge !== undefined && !collapsed" class="side-badge">{{ item.badge }}</span>
          <LumaIcon v-if="item.children?.length && !collapsed" class="luma-menu__chevron" :name="expanded[item.key] ? 'chevron-down' : 'chevron-right'" />
        </button>
        <div v-if="item.children?.length && expanded[item.key] && !collapsed" class="luma-menu__children">
          <button
            v-for="child in item.children"
            :key="child.key"
            class="side-link luma-menu__child"
            :class="{ 'is-active': child.key === modelValue }"
            type="button"
            :disabled="child.disabled"
            @click="select(child)"
          >
            <LumaIcon v-if="child.icon" :name="child.icon" />{{ child.label }}
          </button>
        </div>
      </template>
    </template>
  </nav>
</template>
