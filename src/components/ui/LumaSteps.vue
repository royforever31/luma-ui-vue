<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

export interface StepItem {
  title: string;
  desc?: string;
  state?: "done" | "active" | "todo";
}

defineProps<{ steps: StepItem[]; ariaLabel?: string }>();
</script>

<template>
  <div class="steps" role="list" :aria-label="ariaLabel || '步骤条'">
    <div
      v-for="(step, index) in steps"
      :key="step.title"
      class="step"
      :class="{ 'is-done': step.state === 'done', 'is-active': step.state === 'active' }"
      role="listitem"
      :aria-current="step.state === 'active' ? 'step' : undefined"
    >
      <span class="step__dot">
        <LumaIcon v-if="step.state === 'done'" name="check" />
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
