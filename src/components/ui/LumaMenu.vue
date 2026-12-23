<script setup lang="ts">
import { ref, watch } from "vue";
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

const props = withDefaults(defineProps<{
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
function expandActiveParent() {
  if (!props.modelValue) return;
  for (const group of props.groups) {
    for (const item of group.items) {
      if (item.children?.some((child) => child.key === props.modelValue)) {
        expanded.value = { ...expanded.value, [item.key]: true };
      }
    }
  }
}
watch(() => props.modelValue, expandActiveParent, { immediate: true });
watch(() => props.groups, expandActiveParent, { deep: true });
</script>

<template>
  <nav class="side-nav luma-menu" :class="{ 'luma-menu--collapsed': collapsed }" :aria-label="ariaLabel">
    <div v-for="(group, groupIndex) in groups" :key="groupIndex" class="luma-menu__group">
      <span v-if="group.label" class="side-nav__label luma-menu__group-title">{{ group.label }}</span>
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
          <span v-if="item.badge !== undefined && !collapsed" class="side-badge luma-menu__badge">{{ item.badge }}</span>
          <LumaIcon v-if="item.children?.length && !collapsed" class="luma-menu__chevron" :class="{ 'is-open': !!expanded[item.key] }" name="chevron-down" />
        </button>
        <div v-if="item.children?.length && expanded[item.key] && !collapsed" class="luma-menu__children">
          <button
            v-for="child in item.children"
            :key="child.key"
            class="side-link luma-menu__child"
            :class="{ 'is-active': child.key === modelValue, 'is-disabled': child.disabled }"
            type="button"
            :aria-current="child.key === modelValue ? 'page' : undefined"
            :disabled="child.disabled"
            @click="select(child)"
          >
            <LumaIcon v-if="child.icon" :name="child.icon" /><span>{{ child.label }}</span>
          </button>
        </div>
      </template>
    </div>
  </nav>
</template>
