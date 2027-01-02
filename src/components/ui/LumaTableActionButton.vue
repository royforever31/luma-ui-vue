<script setup lang="ts">
import LumaIcon from "./LumaIcon.vue";

defineOptions({ name: "LumaTableActionButton" });

withDefaults(defineProps<{
  icon: string;
  label: string;
  tone?: "default" | "danger";
  disabled?: boolean;
}>(), {
  tone: "default",
  disabled: false
});

const emit = defineEmits<{ click: [event: MouseEvent] }>();

function onClick(event: MouseEvent) {
  emit("click", event);
}
</script>

<template>
  <button
    type="button"
    class="table-action-btn"
    :class="{ 'table-action-btn--danger': tone === 'danger' }"
    :aria-label="label"
    :disabled="disabled"
    :data-tip="label"
    @click.stop="onClick"
  >
    <LumaIcon :name="icon" />
  </button>
</template>
