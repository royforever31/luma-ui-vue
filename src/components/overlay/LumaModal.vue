<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{
  open: boolean;
  title: string;
  description?: string;
  icon?: string;
  tone?: string;
  width?: string;
  size?: "sm" | "md" | "lg" | "fullscreen";
}>(), { tone: "brand", icon: "users", width: "min(520px, calc(100vw - 28px))", size: "md" });

const emit = defineEmits<{ "update:open": [value: boolean] }>();
const dialog = ref<HTMLDialogElement | null>(null);

function close() { emit("update:open", false); }
function onCancel(event: Event) {
  event.preventDefault();
  close();
}
function onBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) close();
}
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
    <dialog
      ref="dialog"
      class="modal"
      :class="[`modal--${size}`, { 'is-fullscreen': size === 'fullscreen' }]"
      :style="{ width: size === 'md' && !width.startsWith('min(440') ? undefined : width }"
      :aria-labelledby="title ? 'luma-modal-title' : undefined"
      @cancel="onCancel"
      @click="onBackdrop"
    >
      <div class="modal__surface">
        <div class="modal__head">
          <span v-if="icon" class="icon-tile icon-tile--lg" :data-tone="tone"><LumaIcon :name="icon" /></span>
          <div style="flex:1; min-width:0">
            <h3 id="luma-modal-title" class="modal__title">{{ title }}</h3>
            <p v-if="description" class="modal__desc">{{ description }}</p>
          </div>
          <button class="icon-btn modal__close" type="button" aria-label="关闭弹窗" @click="close"><LumaIcon name="x" /></button>
        </div>
        <div class="modal__body"><slot /></div>
        <div v-if="$slots.footer" class="modal__foot"><slot name="footer" :close="close" /></div>
      </div>
    </dialog>
  </Teleport>
</template>
