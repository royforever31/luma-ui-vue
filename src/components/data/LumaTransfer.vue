<script setup lang="ts">
import { computed, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

export interface TransferItem { key: string; label: string; description?: string; }
const props = withDefaults(defineProps<{
  data: TransferItem[];
  modelValue: string[];
  titles?: [string, string];
  searchable?: boolean;
  ariaLabel?: string;
}>(), { titles: () => ["待选择", "已选择"] as [string, string], searchable: true, ariaLabel: "穿梭框" });
const emit = defineEmits<{ "update:modelValue": [keys: string[]] }>();
const keyword = ref("");
const leftChecked = ref<string[]>([]);
const rightChecked = ref<string[]>([]);

const leftItems = computed(() => props.data.filter((item) => !props.modelValue.includes(item.key) && match(item)));
const rightItems = computed(() => props.data.filter((item) => props.modelValue.includes(item.key) && match(item)));
function match(item: TransferItem) {
  const q = keyword.value.trim().toLowerCase();
  return !q || `${item.label} ${item.description || ""}`.toLowerCase().includes(q);
}
function toggle(list: string[], key: string) {
  return list.includes(key) ? list.filter((item) => item !== key) : [...list, key];
}
function moveRight() {
  if (!leftChecked.value.length) return;
  emit("update:modelValue", [...props.modelValue, ...leftChecked.value]);
  leftChecked.value = [];
}
function moveLeft() {
  if (!rightChecked.value.length) return;
  emit("update:modelValue", props.modelValue.filter((key) => !rightChecked.value.includes(key)));
  rightChecked.value = [];
}
</script>

<template>
  <div class="luma-transfer" role="group" :aria-label="ariaLabel">
    <div class="luma-transfer__panel">
      <header class="luma-transfer__head"><b>{{ titles[0] }}</b><span>{{ leftChecked.length }} / {{ leftItems.length }}</span></header>
      <div v-if="searchable" class="search-box luma-transfer__search">
        <LumaIcon class="input__icon" name="search" />
        <input v-model="keyword" class="input" type="search" placeholder="搜索…" aria-label="搜索待选择项">
      </div>
      <div class="luma-transfer__list">
        <label v-for="item in leftItems" :key="item.key" class="luma-transfer__item">
          <input class="check__input" type="checkbox" :checked="leftChecked.includes(item.key)" @change="leftChecked = toggle(leftChecked, item.key)">
          <span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"></path><path class="check__dash" d="M4.2 8h7.6"></path></svg></span>
          <span><b>{{ item.label }}</b><small v-if="item.description">{{ item.description }}</small></span>
        </label>
        <div v-if="!leftItems.length" class="luma-transfer__empty">暂无项目</div>
      </div>
    </div>
    <div class="luma-transfer__actions">
      <button class="btn btn--primary btn--sm" type="button" :disabled="!leftChecked.length" aria-label="移到右侧" @click="moveRight"><LumaIcon name="chevron-right" /></button>
      <button class="btn btn--outline btn--sm" type="button" :disabled="!rightChecked.length" aria-label="移到左侧" @click="moveLeft"><LumaIcon name="chevron-left" /></button>
    </div>
    <div class="luma-transfer__panel">
      <header class="luma-transfer__head"><b>{{ titles[1] }}</b><span>{{ rightChecked.length }} / {{ rightItems.length }}</span></header>
      <div v-if="searchable" class="search-box luma-transfer__search">
        <LumaIcon class="input__icon" name="search" />
        <input class="input" type="search" placeholder="搜索…" aria-label="搜索已选项" @input="keyword = ($event.target as HTMLInputElement).value">
      </div>
      <div class="luma-transfer__list">
        <label v-for="item in rightItems" :key="item.key" class="luma-transfer__item">
          <input class="check__input" type="checkbox" :checked="rightChecked.includes(item.key)" @change="rightChecked = toggle(rightChecked, item.key)">
          <span class="check__box" aria-hidden="true"><svg class="check__mark" viewBox="0 0 16 16"><path class="check__tick" d="M3.4 8.5l2.9 2.9 6.3-6.5"></path><path class="check__dash" d="M4.2 8h7.6"></path></svg></span>
          <span><b>{{ item.label }}</b><small v-if="item.description">{{ item.description }}</small></span>
        </label>
        <div v-if="!rightItems.length" class="luma-transfer__empty">暂无项目</div>
      </div>
    </div>
  </div>
</template>
