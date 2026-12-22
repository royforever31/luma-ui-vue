<script setup lang="ts">
import { ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{
  tone?: string;
  icon?: string;
  title?: string;
  description?: string;
  closable?: boolean;
  banner?: boolean;
}>(), { tone: "brand", icon: "info", closable: true, banner: false });

const emit = defineEmits<{ close: [] }>();
const hiding = ref(false);

function dismiss() {
  hiding.value = true;
  window.setTimeout(() => {
    hiding.value = false;
    emit("close");
  }, 180);
}
</script>

<template>
  <div class="alert" :class="{ 'is-hiding': hiding, 'alert--banner': banner }" :data-tone="tone" role="status">
    <span class="alert__icon"><LumaIcon :name="icon" /></span>
    <div class="alert__body">
      <div class="alert__title"><slot name="title">{{ title }}</slot></div>
      <div v-if="description || $slots.description" class="alert__desc"><slot name="description">{{ description }}</slot></div>
      <div v-if="$slots.actions" class="alert__actions"><slot name="actions" /></div>
    </div>
    <button v-if="closable" class="alert__close" type="button" aria-label="关闭提示" @click="dismiss">
      <LumaIcon name="x" />
    </button>
  </div>
</template>
