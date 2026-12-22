<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

export interface CollapseItem {
  key: string;
  title: string;
  content?: string;
  icon?: string;
  disabled?: boolean;
}
const props = withDefaults(defineProps<{
  items: CollapseItem[];
  modelValue: string[];
  accordion?: boolean;
  bordered?: boolean;
}>(), { accordion: false, bordered: false });
const emit = defineEmits<{ "update:modelValue": [keys: string[]]; change: [keys: string[]] }>();
function toggle(item: CollapseItem) {
  if (item.disabled) return;
  let next: string[];
  if (props.modelValue.includes(item.key)) next = props.modelValue.filter((key) => key !== item.key);
  else next = props.accordion ? [item.key] : [...props.modelValue, item.key];
  emit("update:modelValue", next);
  emit("change", next);
}
</script>

<template>
  <div class="luma-collapse" :class="{ 'luma-collapse--bordered': bordered }">
    <div v-for="item in items" :key="item.key" class="luma-collapse__item" :class="{ 'is-open': modelValue.includes(item.key), 'is-disabled': item.disabled }">
      <button class="luma-collapse__head" type="button" :aria-expanded="modelValue.includes(item.key) ? 'true' : 'false'" :disabled="item.disabled" @click="toggle(item)">
        <LumaIcon v-if="item.icon" :name="item.icon" />
        <span>{{ item.title }}</span>
        <LumaIcon class="luma-collapse__arrow" name="chevron-down" />
      </button>
      <div v-show="modelValue.includes(item.key)" class="luma-collapse__body">
        <slot :name="`body-${item.key}`" :item="item">{{ item.content }}</slot>
      </div>
    </div>
  </div>
</template>
