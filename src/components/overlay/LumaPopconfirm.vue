<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

const props = withDefaults(defineProps<{
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  tone?: "danger" | "brand" | "gold";
  icon?: string;
}>(), { confirmText: "确认", cancelText: "取消", tone: "danger", icon: "alert-triangle" });

const emit = defineEmits<{ confirm: []; cancel: [] }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function confirm() { emit("confirm"); close(); }
function cancel() { emit("cancel"); close(); }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>("[data-popconfirm-trigger]")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown luma-popconfirm" :class="{ 'is-open': open }">
    <span class="luma-popconfirm__trigger">
      <slot name="trigger" :toggle="toggle" :open="open">
        <button class="btn btn--outline" type="button" data-popconfirm-trigger :aria-expanded="open ? 'true' : 'false'" @click="toggle"><slot name="label" /></button>
      </slot>
    </span>
    <div v-show="open" class="popover luma-popconfirm__panel" role="alertdialog" :aria-label="title">
      <div class="luma-popconfirm__head">
        <span class="icon-tile icon-tile--sm" :data-tone="tone"><LumaIcon :name="icon" /></span>
        <div><b>{{ title }}</b><span v-if="description">{{ description }}</span></div>
      </div>
      <div class="luma-popconfirm__actions">
        <button class="btn btn--ghost btn--sm" type="button" @click="cancel">{{ cancelText }}</button>
        <button class="btn btn--sm" :class="tone === 'danger' ? 'btn--danger' : tone === 'gold' ? 'btn--gold' : 'btn--primary'" type="button" @click="confirm">{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>
