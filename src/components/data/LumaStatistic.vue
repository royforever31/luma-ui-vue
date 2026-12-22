<script setup lang="ts">
import { onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { useCountUp } from "@/composables/useCountUp";

const props = withDefaults(defineProps<{
  title: string;
  value: string;
  prefix?: string;
  suffix?: string;
  trend?: string;
  trendTone?: "green" | "red" | "gold" | "brand";
  trendIcon?: string;
  icon?: string;
  tone?: string;
  note?: string;
  duration?: number;
}>(), { prefix: "", suffix: "", trendTone: "green", trendIcon: "arrow-up-right", icon: "", tone: "brand", note: "", duration: 700 });
const { display, start, reset } = useCountUp(props.value);
function play() { reset(); start(props.duration); }
onMounted(() => { window.setTimeout(play, 80); });
defineExpose({ replay: play });
</script>

<template>
  <div class="statistic" :data-tone="tone">
    <div class="statistic__top"><span class="statistic__title">{{ title }}</span><span v-if="icon" class="statistic__icon"><LumaIcon :name="icon" /></span></div>
    <div class="statistic__value"><span v-if="prefix" class="statistic__affix">{{ prefix }}</span>{{ display }}<span v-if="suffix" class="statistic__affix">{{ suffix }}</span></div>
    <div v-if="trend || note" class="statistic__foot">
      <span v-if="trend" class="badge badge--outline" :data-tone="trendTone"><LumaIcon :name="trendIcon" />{{ trend }}</span>
      <span v-if="note" class="statistic__note">{{ note }}</span>
    </div>
  </div>
</template>
