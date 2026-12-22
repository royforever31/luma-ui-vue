<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

export interface StepItem {
  title: string;
  desc?: string;
  state?: "done" | "active" | "error" | "todo";
  disabled?: boolean;
}

withDefaults(defineProps<{ steps: StepItem[]; ariaLabel?: string; orientation?: "horizontal" | "vertical"; clickable?: boolean }>(), { ariaLabel: "步骤条", orientation: "horizontal", clickable: false });
const emit = defineEmits<{ "step-click": [index: number, step: StepItem] }>();
</script>

<template>
  <div class="steps" :class="{ 'steps--vertical': orientation === 'vertical', 'steps--clickable': clickable }" role="list" :aria-label="ariaLabel">
    <div
      v-for="(step, index) in steps"
      :key="step.title"
      class="step"
      :class="{ 'is-done': step.state === 'done', 'is-active': step.state === 'active', 'is-error': step.state === 'error', 'is-clickable': clickable && !step.disabled, 'is-disabled': step.disabled }"
      role="listitem"
      :aria-current="step.state === 'active' ? 'step' : undefined"
      :tabindex="clickable && !step.disabled ? 0 : undefined"
      @click="clickable && !step.disabled && emit('step-click', index, step)"
      @keydown.enter="clickable && !step.disabled && emit('step-click', index, step)"
    >
      <span class="step__dot">
        <LumaIcon v-if="step.state === 'done'" name="check" />
        <LumaIcon v-else-if="step.state === 'error'" name="x" />
        <template v-else>{{ index + 1 }}</template>
      </span>
      <div class="step__body">
        <span class="step__title">{{ step.title }}</span>
        <span v-if="step.desc" class="step__desc">{{ step.desc }}</span>
      </div>
      <span v-if="index < steps.length - 1" class="step__line"></span>
    </div>
  </div>
</template>
