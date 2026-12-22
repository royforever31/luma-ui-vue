<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { useCountUp } from "@/composables/useCountUp";
import { prefersReducedMotion } from "@/utils/format";

const props = withDefaults(defineProps<{
  tone?: string;
  label: string;
  value: string;
  note?: string;
  icon?: string;
  delta?: string;
  deltaTone?: string;
  deltaIcon?: string;
  highlight?: boolean;
  wide?: boolean;
  meta?: string;
}>(), { tone: "brand", icon: "trending-up", deltaTone: "green", deltaIcon: "arrow-up-right", highlight: false, wide: false });
const root = ref<HTMLElement | null>(null);
const { display, start, reset } = useCountUp(props.value);
let observer: IntersectionObserver | null = null;

function play() {
  if (prefersReducedMotion()) return;
  reset();
  start();
}
onMounted(() => {
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) { if (!prefersReducedMotion()) start(); return; }
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      play();
      observer?.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  if (root.value) observer.observe(root.value);
});
onBeforeUnmount(() => observer?.disconnect());
defineExpose({ replay: play });
</script>

<template>
  <div ref="root" class="kpi" :class="{ 'kpi--hl': highlight, 'kpi--wide': wide }" :data-tone="tone">
    <div class="kpi__top">
      <span class="kpi__label">{{ label }}</span>
      <span v-if="icon" class="kpi__icon"><LumaIcon :name="icon" /></span>
    </div>
    <div class="kpi__value">{{ display }}</div>
    <div v-if="note" class="kpi__note">{{ note }}</div>
    <div v-if="delta || meta || $slots.footer" class="kpi__foot">
      <span v-if="delta" class="kpi__delta" :data-tone="deltaTone"><LumaIcon :name="deltaIcon" />{{ delta }}</span>
      <span v-if="meta" class="kpi__note" style="margin-top:0">{{ meta }}</span>
      <slot name="footer" />
    </div>
  </div>
</template>
