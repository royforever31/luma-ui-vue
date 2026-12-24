<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

export interface StepItem {
  title: string;
  desc?: string;
  state?: "done" | "active" | "error" | "todo";
  disabled?: boolean;
}

withDefaults(defineProps<{ steps: StepItem[]; ariaLabel?: string; orientation?: "horizontal" | "vertical"; clickable?: boolean; compact?: boolean }>(), { ariaLabel: "步骤条", orientation: "horizontal", clickable: false, compact: false });
const emit = defineEmits<{ "step-click": [index: number, step: StepItem] }>();

function select(index: number, step: StepItem) {
  if (!step.disabled) emit("step-click", index, step);
}
</script>

<template>
  <div class="steps" :class="{ 'steps--vertical': orientation === 'vertical', 'steps--clickable': clickable, 'steps--compact': compact }" role="list" :aria-label="ariaLabel">
    <div
      v-for="(step, index) in steps"
      :key="step.title"
      class="step"
      :class="{ 'is-done': step.state === 'done', 'is-active': step.state === 'active', 'is-error': step.state === 'error', 'is-disabled': step.disabled }"
      role="listitem"
      :aria-current="step.state === 'active' ? 'step' : undefined"
    >
      <component
        :is="clickable ? 'button' : 'div'"
        class="step__main"
        :type="clickable ? 'button' : undefined"
        :disabled="clickable ? step.disabled : undefined"
        :tabindex="!clickable || step.disabled ? undefined : 0"
        @click="clickable && select(index, step)"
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
      </component>
      <span v-if="index < steps.length - 1" class="step__line" aria-hidden="true"></span>
    </div>
  </div>
</template>
