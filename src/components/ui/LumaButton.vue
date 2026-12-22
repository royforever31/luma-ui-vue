<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

type Variant = "primary" | "outline" | "ghost" | "gold" | "danger" | "link";

const props = withDefaults(defineProps<{
  variant?: Variant;
  icon?: string;
  iconRight?: string;
  loading?: boolean;
  disabled?: boolean;
  block?: boolean;
  type?: "button" | "submit" | "reset";
  iconOnly?: boolean;
  pressed?: boolean;
}>(), {
  variant: "primary",
  loading: false,
  disabled: false,
  block: false,
  type: "button",
  iconOnly: false
});

const emit = defineEmits<{ click: [event: MouseEvent] }>();

function onClick(event: MouseEvent) {
  if (props.loading || props.disabled) {
    event.preventDefault();
    return;
  }
  emit("click", event);
}
</script>

<template>
  <button
    :type="type"
    class="btn"
    :class="[`btn--${variant}`, { 'is-loading': loading, 'btn--block': block, 'btn--icon': iconOnly, 'is-pressed': pressed }]"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :aria-pressed="pressed === undefined ? undefined : (pressed ? 'true' : 'false')"
    @click="onClick"
  >
    <LumaIcon v-if="icon && !loading" :name="icon" />
    <slot v-if="!iconOnly" />
    <LumaIcon v-if="iconRight" :name="iconRight" />
  </button>
</template>
