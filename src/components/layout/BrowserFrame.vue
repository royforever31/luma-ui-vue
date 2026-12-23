<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{
  url?: string;
  sizeLabel?: string;
  previewWidth?: number | "full";
  ariaLabel?: string;
  hideExpand?: boolean;
  teleport?: boolean;
}>(), {
  url: "luma.app / workspace",
  sizeLabel: "DESKTOP · 1440",
  previewWidth: "full",
  ariaLabel: "页面预览",
  hideExpand: false,
  teleport: true
});

const fullscreen = ref(false);
const root = ref<HTMLElement | null>(null);
const expandBtn = ref<HTMLButtonElement | null>(null);
let previousOverflow = "";

function open() {
  if (fullscreen.value) return;
  previousOverflow = document.body.style.overflow;
  fullscreen.value = true;
  document.body.classList.add("preview-open");
  nextTick(() => {
    const dialog = root.value?.querySelector<HTMLElement>(".browser");
    dialog?.focus?.();
  });
}
function close() {
  if (!fullscreen.value) return;
  fullscreen.value = false;
  document.body.classList.remove("preview-open");
  document.body.style.overflow = previousOverflow;
  nextTick(() => expandBtn.value?.focus());
}
function toggle() { fullscreen.value ? close() : open(); }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && fullscreen.value) {
    event.stopPropagation();
    close();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  document.body.classList.remove("preview-open");
  document.body.style.overflow = previousOverflow;
});
watch(fullscreen, (value) => {
  if (!value) document.body.classList.remove("preview-open");
});

defineExpose({ open, close, fullscreen });
</script>

<template>
  <Teleport to="body" :disabled="!teleport || !fullscreen">
    <div
      ref="root"
      class="browser"
      :class="{ 'is-fullscreen': fullscreen }"
      :tabindex="fullscreen ? -1 : undefined"
      :role="fullscreen ? 'dialog' : undefined"
      :aria-modal="fullscreen ? 'true' : undefined"
      :aria-label="fullscreen ? `${ariaLabel}全屏预览` : ariaLabel"
    >
      <div class="browser__bar">
        <div class="browser__dots" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="browser__url"><LumaIcon name="lock" />{{ url }}</div>
        <div class="browser__actions">
          <span class="browser__size">{{ sizeLabel }}</span>
          <button v-if="!hideExpand" ref="expandBtn" class="browser__expand" type="button" :aria-expanded="fullscreen ? 'true' : 'false'" @click="toggle">
            <LumaIcon :name="fullscreen ? 'minimize' : 'maximize'" /><span>{{ fullscreen ? "退出全屏" : "全屏预览" }}</span>
          </button>
        </div>
      </div>
      <div class="browser__viewport" :style="{ '--frame-width': previewWidth === 'full' ? '100%' : `${previewWidth}px` }">
        <slot />
      </div>
    </div>
  </Teleport>
</template>
