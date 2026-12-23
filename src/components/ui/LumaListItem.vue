<script setup lang="ts">
withDefaults(defineProps<{
  clickable?: boolean;
  active?: boolean;
  unread?: boolean;
  disabled?: boolean;
  tone?: string;
  type?: "button" | "submit";
}>(), { clickable: false, active: false, unread: false, disabled: false, type: "button" });
const emit = defineEmits<{ click: [event: MouseEvent] }>();
</script>

<template>
  <component
    :is="clickable ? 'button' : 'div'"
    class="luma-list-item"
    :class="{ 'is-active': active, 'is-unread': unread, 'is-disabled': disabled, 'luma-list-item--button': clickable }"
    :data-tone="tone"
    :type="clickable ? type : undefined"
    :disabled="clickable ? disabled : undefined"
    role="listitem"
    @click="clickable && emit('click', $event)"
  >
    <slot name="icon" />
    <div v-if="$slots.title || $slots.meta || $slots.description || $slots.default" class="luma-list-item__body">
      <div v-if="$slots.title || $slots.meta" class="luma-list-item__top">
        <div class="luma-list-item__title"><slot name="title" /></div>
        <div v-if="$slots.meta" class="luma-list-item__meta"><slot name="meta" /></div>
      </div>
      <div v-if="$slots.description || $slots.default" class="luma-list-item__desc"><slot name="description" /><slot /></div>
    </div>
    <div v-if="$slots.actions" class="luma-list-item__actions"><slot name="actions" /></div>
  </component>
</template>
