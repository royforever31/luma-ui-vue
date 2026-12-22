<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const visible = ref(true);
let timer = 0;
onMounted(() => {
  const root = document.documentElement;
  window.setTimeout(() => {
    root.classList.remove("is-loading");
    root.classList.add("is-loaded");
    timer = window.setTimeout(() => { visible.value = false; }, 520);
  }, 360);
});
onBeforeUnmount(() => window.clearTimeout(timer));
</script>

<template>
  <div v-if="visible" class="page-loader" data-page-loader aria-hidden="true">
    <div class="page-loader__inner">
      <span class="page-loader__mark">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
          <path d="M5.5 14.5a6.8 6.8 0 0 1 11.4-5"></path>
          <path d="M18.8 14.5a6.8 6.8 0 0 1-9 5.7" opacity=".55"></path>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"></circle>
        </svg>
      </span>
      <span class="page-loader__word">Luma<small>柔光渐层</small></span>
      <span class="page-loader__bar" aria-hidden="true"><i></i></span>
      <span class="page-loader__hint">正在准备工作台…</span>
    </div>
  </div>
</template>
