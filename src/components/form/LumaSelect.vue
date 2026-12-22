<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

export interface SelectOption {
  value: string;
  label: string;
  icon?: string;
}

const props = withDefaults(defineProps<{
  modelValue: string;
  options: SelectOption[];
  ariaLabel?: string;
  placeholder?: string;
  end?: boolean;
  leadingIcon?: string;
}>(), { ariaLabel: "请选择", placeholder: "请选择", end: false });

const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);
const selected = computed(() => props.options.find((item) => item.value === props.modelValue));

function toggle() { open.value = !open.value; }
function choose(option: SelectOption) {
  emit("update:modelValue", option.value);
  open.value = false;
}
function close() { open.value = false; }
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    open.value = false;
    root.value?.querySelector<HTMLElement>(".select-trigger")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div
    ref="root"
    v-click-outside="close"
    class="dropdown"
    :class="{ 'is-open': open, 'dropdown--end': end }"
    style="display:block"
  >
    <button
      class="select-trigger"
      type="button"
      aria-haspopup="listbox"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-label="ariaLabel"
      @click="toggle"
    >
      <span class="select-trigger__lead" v-if="leadingIcon">
        <LumaIcon :name="leadingIcon" />
      </span>
      <span class="select-label" :class="{ 'is-placeholder': !selected }">{{ selected?.label ?? placeholder }}</span>
      <LumaIcon name="chevron-down" />
    </button>
    <div v-show="open" class="menu" role="listbox" style="width:100%">
      <button
        v-for="option in options"
        :key="option.value"
        class="menu__item"
        :class="{ 'is-selected': option.value === modelValue }"
        type="button"
        role="option"
        :aria-selected="option.value === modelValue ? 'true' : 'false'"
        @click="choose(option)"
      >
        <LumaIcon v-if="option.icon" :name="option.icon" />
        {{ option.label }}
        <LumaIcon class="menu__check" name="check" />
      </button>
    </div>
  </div>
</template>
