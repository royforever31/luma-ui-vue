<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

export interface CarouselItem { key: string; title: string; description?: string; background?: string; icon?: string; }
const props = withDefaults(defineProps<{
  items: CarouselItem[];
  modelValue?: number;
  autoplay?: boolean;
  interval?: number;
  ariaLabel?: string;
}>(), { modelValue: 0, autoplay: false, interval: 4000, ariaLabel: "轮播" });
const emit = defineEmits<{ "update:modelValue": [index: number] }>();
const index = ref(props.modelValue);
let timer: number | undefined;
watch(() => props.modelValue, (value) => { index.value = value; });
function go(next: number) {
  if (!props.items.length) return;
  index.value = (next + props.items.length) % props.items.length;
  emit("update:modelValue", index.value);
  restart();
}
function restart() {
  if (!props.autoplay) return;
  window.clearInterval(timer);
  timer = window.setInterval(() => go(index.value + 1), props.interval);
}
onMounted(restart);
onBeforeUnmount(() => window.clearInterval(timer));
</script>

<template>
  <div class="luma-carousel" role="region" aria-roledescription="carousel" :aria-label="ariaLabel">
    <div class="luma-carousel__track">
      <div v-for="(item, i) in items" :key="item.key" class="luma-carousel__slide" :class="{ 'is-active': i === index }" :style="{ background: item.background || 'var(--grad-brand)' }" :aria-hidden="i === index ? 'false' : 'true'">
        <span v-if="item.icon" class="luma-carousel__icon"><LumaIcon :name="item.icon" /></span>
        <div class="luma-carousel__copy"><b>{{ item.title }}</b><p v-if="item.description">{{ item.description }}</p></div>
      </div>
    </div>
    <button class="luma-carousel__nav is-prev" type="button" aria-label="上一张" @click="go(index - 1)"><LumaIcon name="chevron-left" /></button>
    <button class="luma-carousel__nav is-next" type="button" aria-label="下一张" @click="go(index + 1)"><LumaIcon name="chevron-right" /></button>
    <div class="luma-carousel__dots">
      <button v-for="(item, i) in items" :key="item.key" type="button" :class="{ 'is-active': i === index }" :aria-label="`第 ${i + 1} 张：${item.title}`" :aria-current="i === index ? 'true' : undefined" @click="go(i)"></button>
    </div>
  </div>
</template>
