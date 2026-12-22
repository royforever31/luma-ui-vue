<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

export interface TreeNode {
  key: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  children?: TreeNode[];
}
const props = withDefaults(defineProps<{
  data: TreeNode[];
  modelValue?: string;
  defaultExpanded?: string[];
  ariaLabel?: string;
}>(), { defaultExpanded: () => [], ariaLabel: "树形控件" });
const emit = defineEmits<{ "update:modelValue": [key: string]; select: [node: TreeNode] }>();
const expanded = ref<string[]>([...props.defaultExpanded]);

function toggle(key: string) {
  expanded.value = expanded.value.includes(key) ? expanded.value.filter((item) => item !== key) : [...expanded.value, key];
}
function select(node: TreeNode) {
  if (node.disabled) return;
  if (node.children?.length) { toggle(node.key); return; }
  emit("update:modelValue", node.key);
  emit("select", node);
}
</script>

<template>
  <div class="luma-tree" role="tree" :aria-label="ariaLabel">
    <template v-for="node in data" :key="node.key">
      <div
        class="luma-tree__node"
        :class="{ 'is-active': node.key === modelValue, 'is-disabled': node.disabled }"
        role="treeitem"
        :aria-expanded="node.children?.length ? (expanded.includes(node.key) ? 'true' : 'false') : undefined"
        :aria-selected="node.key === modelValue ? 'true' : 'false'"
        :tabindex="node.disabled ? -1 : 0"
        @click="select(node)"
        @keydown.enter.prevent="select(node)"
        @keydown.space.prevent="select(node)"
      >
        <button v-if="node.children?.length" class="luma-tree__toggle" type="button" :aria-label="expanded.includes(node.key) ? '收起' : '展开'" @click.stop="toggle(node.key)">
          <LumaIcon :name="expanded.includes(node.key) ? 'chevron-down' : 'chevron-right'" />
        </button>
        <span v-else class="luma-tree__spacer"></span>
        <LumaIcon v-if="node.icon" :name="node.icon" />
        <span class="luma-tree__label">{{ node.label }}</span>
      </div>
      <div v-if="node.children?.length && expanded.includes(node.key)" class="luma-tree__children">
        <LumaTree :data="node.children" :model-value="modelValue" :default-expanded="defaultExpanded" :aria-label="node.label" @update:model-value="emit('update:modelValue', $event)" @select="emit('select', $event)" />
      </div>
    </template>
  </div>
</template>
