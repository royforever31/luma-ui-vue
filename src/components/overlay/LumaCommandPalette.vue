<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  group?: string;
  shortcut?: string;
  keywords?: string;
}
const props = withDefaults(defineProps<{
  open: boolean;
  commands: CommandItem[];
  placeholder?: string;
  ariaLabel?: string;
}>(), { placeholder: "搜索页面、组件或操作…", ariaLabel: "命令面板" });
const emit = defineEmits<{ "update:open": [value: boolean]; select: [command: CommandItem] }>();
const query = ref("");
const activeIndex = ref(0);
const input = ref<HTMLInputElement | null>(null);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return props.commands;
  return props.commands.filter((item) => `${item.label} ${item.description || ""} ${item.group || ""} ${item.keywords || ""}`.toLowerCase().includes(q));
});
const grouped = computed(() => {
  const map = new Map<string, CommandItem[]>();
  filtered.value.forEach((item) => {
    const group = item.group || "快捷操作";
    if (!map.has(group)) map.set(group, []);
    map.get(group)!.push(item);
  });
  return Array.from(map.entries());
});
watch(() => props.open, (value) => {
  if (!value) return;
  query.value = "";
  activeIndex.value = 0;
  nextTick(() => input.value?.focus());
});
watch(filtered, () => { activeIndex.value = 0; });

function close() { emit("update:open", false); }
function choose(command: CommandItem) { emit("select", command); close(); }
function onKeydown(event: KeyboardEvent) {
  if (!props.open) return;
  if (event.key === "Escape") { event.stopPropagation(); close(); return; }
  if (event.key === "ArrowDown") { event.preventDefault(); activeIndex.value = Math.min(filtered.value.length - 1, activeIndex.value + 1); }
  if (event.key === "ArrowUp") { event.preventDefault(); activeIndex.value = Math.max(0, activeIndex.value - 1); }
  if (event.key === "Enter") { event.preventDefault(); const item = filtered.value[activeIndex.value]; if (item) choose(item); }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="luma-command" role="dialog" aria-modal="true" :aria-label="ariaLabel" @click.self="close">
      <div class="luma-command__panel">
        <div class="luma-command__search">
          <LumaIcon name="search" />
          <input ref="input" v-model="query" type="search" :placeholder="placeholder" :aria-label="ariaLabel">
          <button class="kbd" type="button" aria-label="关闭命令面板" @click="close">Esc</button>
        </div>
        <div class="luma-command__list" role="listbox">
          <template v-for="[group, items] in grouped" :key="group">
            <div class="luma-command__group">{{ group }}</div>
            <button
              v-for="item in items"
              :key="item.id"
              class="luma-command__item"
              :class="{ 'is-active': filtered.indexOf(item) === activeIndex }"
              type="button"
              role="option"
              :aria-selected="filtered.indexOf(item) === activeIndex ? 'true' : 'false'"
              @mouseenter="activeIndex = filtered.indexOf(item)"
              @click="choose(item)"
            >
              <span class="luma-command__icon"><LumaIcon :name="item.icon || 'command'" /></span>
              <span class="luma-command__copy"><b>{{ item.label }}</b><small v-if="item.description">{{ item.description }}</small></span>
              <span v-if="item.shortcut" class="kbd">{{ item.shortcut }}</span>
            </button>
          </template>
          <div v-if="!filtered.length" class="luma-command__empty">
            <LumaIcon name="search" /><b>没有找到匹配结果</b><span>试试搜索「按钮」「日期」或「布局」</span>
          </div>
        </div>
        <div class="luma-command__foot">
          <span><span class="kbd">↑</span><span class="kbd">↓</span> 选择</span>
          <span><span class="kbd">↵</span> 打开</span>
          <span><span class="kbd">Esc</span> 关闭</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>
