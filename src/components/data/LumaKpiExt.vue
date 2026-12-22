<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { KPI_DURATION, useCountUp } from "@/composables/useCountUp";
import { prefersReducedMotion } from "@/utils/format";

type Kind = "spark" | "ring" | "bars";

const props = withDefaults(defineProps<{
  kind: Kind;
  tone?: string;
  label: string;
  value?: string;
  sub?: string;
  icon?: string;
  bottomLeft?: string;
  bottomRight?: string;
  percent?: number;
  ringSmall?: string;
  copyCurrent?: string;
  copyTotal?: string;
  copyDesc?: string;
  bars?: number[];
  delta?: string;
}>(), {
  tone: "blue",
  icon: "trending-up",
  percent: 82,
  ringSmall: "完成度",
  copyCurrent: "69",
  copyTotal: "84",
  bars: () => [38, 52, 46, 64, 58, 76, 70, 88, 72, 64],
  value: "",
  sub: "",
  bottomLeft: "",
  bottomRight: "",
  copyDesc: "",
  delta: ""
});

const root = ref<HTMLElement | null>(null);
const sparkLine = ref<SVGPathElement | null>(null);
const sparkArea = ref<SVGPathElement | null>(null);
const sparkDot = ref<SVGCircleElement | null>(null);
const ringBar = ref<SVGCircleElement | null>(null);
const barsEl = ref<HTMLElement | null>(null);
const sparkId = `spark-${Math.random().toString(36).slice(2, 8)}`;

const valueCount = useCountUp(props.value);
const copyCurrentCount = useCountUp(props.copyCurrent);
const copyTotalCount = useCountUp(props.copyTotal);

let observer: IntersectionObserver | null = null;
let sparkTimer = 0;
let ringTimer = 0;
let barTimer = 0;
const circumference = 276.5;
const ringTarget = computed(() => circumference * (1 - Math.max(0, Math.min(100, props.percent)) / 100));

function animateSpark() {
  const line = sparkLine.value;
  const area = sparkArea.value;
  const dot = sparkDot.value;
  if (!line) return;
  const length = (() => { try { return line.getTotalLength() || 360; } catch { return 360; } })();
  line.style.transition = "none";
  line.style.strokeDasharray = `${length}px`;
  line.style.strokeDashoffset = `${length}px`;
  if (area) {
    area.style.transition = "none";
    area.style.opacity = "0";
    area.style.transform = "scaleY(.18)";
  }
  if (dot) {
    dot.style.transition = "none";
    dot.style.transform = "scale(0)";
  }
  void line.getBoundingClientRect();
  const ease = "cubic-bezier(.33, 1, .68, 1)";
  line.style.transition = `stroke-dashoffset ${KPI_DURATION}ms ${ease}`;
  line.style.strokeDashoffset = "0px";
  if (area) {
    area.style.transition = `opacity ${KPI_DURATION}ms ${ease}, transform ${KPI_DURATION}ms ${ease}`;
    area.style.opacity = "1";
    area.style.transform = "scaleY(1)";
  }
  if (dot) {
    dot.style.transition = `transform 340ms cubic-bezier(.22, 1.4, .36, 1) ${Math.max(0, KPI_DURATION - 300)}ms`;
    dot.style.transform = "scale(1)";
  }
  sparkTimer = window.setTimeout(() => {
    line.style.transition = "";
    line.style.strokeDasharray = "";
    line.style.strokeDashoffset = "";
    if (area) { area.style.transition = ""; area.style.opacity = ""; area.style.transform = ""; }
    if (dot) { dot.style.transition = ""; dot.style.transform = ""; }
  }, KPI_DURATION + 520);
}

function animateRing() {
  const bar = ringBar.value;
  if (!bar) return;
  bar.style.transition = "none";
  bar.style.strokeDashoffset = `${circumference}px`;
  void bar.getBoundingClientRect();
  bar.style.transition = `stroke-dashoffset ${KPI_DURATION}ms cubic-bezier(.33, 1, .68, 1)`;
  bar.style.strokeDashoffset = `${ringTarget.value}px`;
  ringTimer = window.setTimeout(() => { bar.style.transition = ""; }, KPI_DURATION + 90);
}

function animateBars() {
  const chart = barsEl.value;
  if (!chart) return;
  chart.querySelectorAll<HTMLElement>("i").forEach((bar, index) => bar.style.setProperty("--d", `${Math.round(index * 12)}ms`));
  chart.classList.remove("is-charting");
  void chart.offsetWidth;
  chart.classList.add("is-charting");
  barTimer = window.setTimeout(() => chart.classList.remove("is-charting"), KPI_DURATION + 260);
}

function play() {
  if (prefersReducedMotion()) return;
  valueCount.reset();
  copyCurrentCount.reset();
  copyTotalCount.reset();
  valueCount.start(KPI_DURATION);
  if (props.kind === "ring") {
    copyCurrentCount.start(KPI_DURATION);
    copyTotalCount.start(KPI_DURATION);
  }
  nextTick(() => {
    if (props.kind === "spark") animateSpark();
    if (props.kind === "ring") animateRing();
    if (props.kind === "bars") animateBars();
  });
}

onMounted(() => {
  if (prefersReducedMotion()) return;
  if (props.kind === "ring") {
    if (ringBar.value) ringBar.value.style.strokeDashoffset = `${circumference}px`;
  }
  if (!("IntersectionObserver" in window)) { play(); return; }
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      play();
      observer?.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  if (root.value) observer.observe(root.value);
});
onBeforeUnmount(() => {
  observer?.disconnect();
  window.clearTimeout(sparkTimer);
  window.clearTimeout(ringTimer);
  window.clearTimeout(barTimer);
});
defineExpose({ replay: play });
</script>

<template>
  <div ref="root" class="kpi-ext" :data-tone="tone">
    <div class="kpi-ext__top">
      <div v-if="value">
        <span class="kpi-ext__label">{{ label }}</span>
        <div class="kpi-ext__value" style="margin-top:6px">{{ valueCount.display.value }}<small v-if="sub">{{ sub }}</small></div>
      </div>
      <span v-else class="kpi-ext__label">{{ label }}</span>
      <span v-if="icon" class="kpi__icon"><LumaIcon :name="icon" /></span>
    </div>

    <!-- Sparkline -->
    <template v-if="kind === 'spark'">
      <svg class="kpi-ext__spark" viewBox="0 0 220 54" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient :id="sparkId" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" :class="`svg-stop-${tone}-a`" stop-opacity=".28"></stop>
            <stop offset="100%" :class="`svg-stop-${tone}-a`" stop-opacity="0"></stop>
          </linearGradient>
        </defs>
        <path
          ref="sparkArea"
          class="kpi-ext__spark-area"
          d="M0 44 C18 42 28 34 46 36 C64 38 74 24 94 27 C114 30 126 18 146 20 C166 22 184 10 220 8 L220 54 L0 54 Z"
          :fill="`url(#${sparkId})`"
        ></path>
        <path
          ref="sparkLine"
          class="kpi-ext__spark-line"
          :class="`svg-${tone}-line`"
          d="M0 44 C18 42 28 34 46 36 C64 38 74 24 94 27 C114 30 126 18 146 20 C166 22 184 10 220 8"
          fill="none"
          stroke-width="2.4"
          stroke-linecap="round"
        ></path>
        <circle ref="sparkDot" class="kpi-ext__spark-dot" :class="`svg-point-${tone}`" cx="220" cy="8" r="4" stroke-width="2.2"></circle>
      </svg>
    </template>

    <!-- Ring -->
    <template v-else-if="kind === 'ring'">
      <div class="kpi-ext__ring-row">
        <div class="ring" role="img" :aria-label="`${label} ${percent}%`">
          <svg viewBox="0 0 112 112" aria-hidden="true">
            <defs>
              <linearGradient :id="`ringExt-${sparkId}`" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" class="svg-stop-green-a"></stop>
                <stop offset="100%" class="svg-stop-green-b"></stop>
              </linearGradient>
            </defs>
            <circle class="ring__track" cx="56" cy="56" r="44"></circle>
            <circle
              ref="ringBar"
              class="ring__bar"
              cx="56"
              cy="56"
              r="44"
              :stroke="`url(#ringExt-${sparkId})`"
              :stroke-dasharray="circumference"
              :stroke-dashoffset="ringTarget"
            ></circle>
          </svg>
          <span class="ring__value">{{ percent }}%<small>{{ ringSmall }}</small></span>
        </div>
        <div class="kpi-ext__ring-copy">
          <b>{{ copyCurrentCount.display.value }} / {{ copyTotalCount.display.value }} 条已发布</b>
          <span>{{ copyDesc }}</span>
        </div>
      </div>
    </template>

    <!-- Bars -->
    <template v-else>
      <div ref="barsEl" class="bar-chart" aria-hidden="true">
        <i
          v-for="(height, index) in bars"
          :key="index"
          :style="{ '--h': `${height}%` }"
          :class="{ 'is-muted': index >= bars.length - 2 }"
        ></i>
      </div>
    </template>

    <div class="kpi-ext__bottom">
      <span>{{ bottomLeft }}</span>
      <span v-if="delta" class="kpi__delta" data-tone="green"><LumaIcon name="arrow-up-right" />{{ delta }}</span>
      <slot name="bottom-right">
        <span v-if="bottomRight">{{ bottomRight }}</span>
      </slot>
    </div>
  </div>
</template>
