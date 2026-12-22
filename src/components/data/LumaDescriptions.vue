<script setup lang="ts">
export interface DescriptionItem {
  label: string;
  value?: string | number;
  span?: boolean;
}
withDefaults(defineProps<{ items: DescriptionItem[]; columns?: 1 | 2 | 3; bordered?: boolean }>(), { columns: 1, bordered: false });
</script>

<template>
  <dl class="dl luma-descriptions" :class="[`luma-descriptions--cols-${columns}`, { 'luma-descriptions--bordered': bordered }]">
    <template v-for="(item, index) in items" :key="`${item.label}-${index}`">
      <div class="luma-descriptions__pair" :class="{ 'luma-descriptions__pair--span': item.span }">
        <dt>{{ item.label }}</dt>
        <dd><slot :name="`value-${index}`" :item="item">{{ item.value }}</slot></dd>
      </div>
    </template>
  </dl>
</template>
