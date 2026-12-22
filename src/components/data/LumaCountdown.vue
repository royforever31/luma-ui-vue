<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const props = withDefaults(defineProps<{
  target: string | number | Date;
  title?: string;
  compact?: boolean;
  ariaLabel?: string;
}>(), { title: "", compact: false, ariaLabel: "倒计时" });
const emit = defineEmits<{ finish: [] }>();
const now = ref(Date.now());
const endTime = computed(() => new Date(props.target).getTime());
const diff = computed(() => Math.max(0, endTime.value - now.value));
const days = computed(() => Math.floor(diff.value / 86400000));
const hours = computed(() => Math.floor((diff.value % 86400000) / 3600000));
const minutes = computed(() => Math.floor((diff.value % 3600000) / 60000));
const seconds = computed(() => Math.floor((diff.value % 60000) / 1000));
const units = computed(() => [
  { label: "天", value: days.value }, { label: "时", value: hours.value }, { label: "分", value: minutes.value }, { label: "秒", value: seconds.value }
]);
let timer: number | undefined;
onMounted(() => {
  timer = window.setInterval(() => {
    now.value = Date.now();
    if (diff.value <= 0) { window.clearInterval(timer); emit("finish"); }
  }, 1000);
});
onBeforeUnmount(() => window.clearInterval(timer));
const pad = (n: number) => n < 10 ? `0${n}` : String(n);
</script>

<template>
  <div class="luma-countdown" :class="{ 'is-compact': compact }" role="timer" :aria-label="ariaLabel">
    <span v-if="title" class="luma-countdown__title">{{ title }}</span>
    <div class="luma-countdown__units">
      <template v-for="(unit, index) in units" :key="unit.label">
        <span class="luma-countdown__unit"><b>{{ index === 0 ? unit.value : pad(unit.value) }}</b><small>{{ unit.label }}</small></span>
        <i v-if="index < units.length - 1">:</i>
      </template>
    </div>
  </div>
</template>
