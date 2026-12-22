<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{
  open: boolean;
  title: string;
  description?: string;
  icon?: string;
  tone?: string;
  placement?: "right" | "left" | "top" | "bottom";
  size?: "sm" | "md" | "lg";
}>(), { tone: "blue", icon: "sliders", placement: "right", size: "md" });

const emit = defineEmits<{ "update:open": [value: boolean] }>();
const dialog = ref<HTMLDialogElement | null>(null);

function close() { emit("update:open", false); }
function onCancel(event: Event) { event.preventDefault(); close(); }
function onBackdrop(event: MouseEvent) { if (event.target === dialog.value) close(); }
function sync(open: boolean) {
  const el = dialog.value;
  if (!el) return;
  if (open) {
    if (!el.open) {
      if (typeof el.showModal === "function") el.showModal();
      else el.setAttribute("open", "");
    }
  } else if (el.open) {
    if (typeof el.close === "function") el.close();
    else el.removeAttribute("open");
  }
}
watch(() => props.open, (value) => nextTick(() => sync(value)), { immediate: true });
onBeforeUnmount(() => {
  const el = dialog.value;
  if (el?.open && typeof el.close === "function") el.close();
});
</script>

<template>
  <Teleport to="body">
    <dialog ref="dialog" class="drawer" :class="[`drawer--${placement}`, `drawer--${size}`]" :aria-labelledby="'luma-drawer-title'" @cancel="onCancel" @click="onBackdrop">
      <div class="drawer__surface">
        <div class="drawer__head">
          <span v-if="icon" class="icon-tile icon-tile--lg" :data-tone="tone"><LumaIcon :name="icon" /></span>
          <div style="flex:1; min-width:0">
            <h3 id="luma-drawer-title" class="drawer__title">{{ title }}</h3>
            <p v-if="description" class="drawer__desc">{{ description }}</p>
          </div>
          <button class="icon-btn modal__close" type="button" aria-label="关闭抽屉" @click="close"><LumaIcon name="x" /></button>
        </div>
        <div class="drawer__body"><slot /></div>
        <div v-if="$slots.footer" class="drawer__foot"><slot name="footer" :close="close" /></div>
      </div>
    </dialog>
  </Teleport>
</template>
