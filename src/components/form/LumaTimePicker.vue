<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";
import { clickOutside } from "@/directives/clickOutside";

const props = withDefaults(defineProps<{
  modelValue: string;
  from?: string;
  to?: string;
  step?: number;
  ariaLabel?: string;
  bare?: boolean;
}>(), { from: "08:00", to: "20:00", step: 30, ariaLabel: "选择时间", bare: false });

const emit = defineEmits<{ "update:modelValue": [value: string] }>();
const open = ref(false);
const root = ref<HTMLElement | null>(null);

function parseHM(value: string) {
  const [h, m] = String(value).split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}
function hm(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h < 10 ? "0" : ""}${h}:${m < 10 ? "0" : ""}${m}`;
}
const options = computed(() => {
  const list: string[] = [];
  for (let m = parseHM(props.from); m <= parseHM(props.to); m += props.step) list.push(hm(m));
  return list;
});

function toggle() { open.value = !open.value; }
function close() { open.value = false; }
function pick(value: string) {
  emit("update:modelValue", value);
  close();
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) {
    event.stopPropagation();
    close();
    root.value?.querySelector<HTMLElement>("[data-time-open]")?.focus();
  }
}
onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <div ref="root" v-click-outside="close" class="dropdown time-picker" :class="{ 'is-open': open, 'time-picker--bare': bare }">
    <button class="select-trigger" type="button" data-time-open aria-haspopup="listbox" :aria-expanded="open ? 'true' : 'false'" :aria-label="ariaLabel" @click="toggle">
      <span class="select-trigger__lead"><LumaIcon v-if="!bare" name="clock" /><span>{{ modelValue }}</span></span>
      <LumaIcon v-if="!bare" name="chevron-down" />
    </button>
    <div v-show="open" class="menu menu--sm time-menu" role="listbox" :aria-label="ariaLabel">
      <button
        v-for="option in options"
        :key="option"
        class="menu__item"
        :class="{ 'is-selected': option === modelValue }"
        type="button"
        role="option"
        :aria-selected="option === modelValue ? 'true' : 'false'"
        @click="pick(option)"
      >
        {{ option }}
        <LumaIcon class="menu__check" name="check" />
      </button>
    </div>
  </div>
</template>
