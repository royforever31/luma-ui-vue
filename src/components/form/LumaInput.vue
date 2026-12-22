<script setup lang="ts">
import { computed, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

const props = withDefaults(defineProps<{
  modelValue?: string | number;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  invalid?: boolean;
  valid?: boolean;
  leadingIcon?: string;
  trailingIcon?: string;
  password?: boolean;
  ariaLabel?: string;
}>(), {
  modelValue: "",
  type: "text",
  disabled: false,
  readonly: false,
  invalid: false,
  valid: false,
  password: false
});

const emit = defineEmits<{ "update:modelValue": [value: string]; enter: [value: string] }>();
const showPassword = ref(false);
const inputType = computed(() => props.password ? (showPassword.value ? "text" : "password") : props.type);
const hasLeading = computed(() => Boolean(props.leadingIcon));
const hasTrailing = computed(() => Boolean(props.trailingIcon || props.password));

function onInput(event: Event) {
  emit("update:modelValue", (event.target as HTMLInputElement).value);
}
</script>

<template>
  <div class="input-wrap" :class="{ 'input-wrap--leading': hasLeading, 'input-wrap--trailing': hasTrailing }">
    <LumaIcon v-if="leadingIcon" class="input__icon" :name="leadingIcon" />
    <input
      class="input"
      :class="{ 'input--invalid': invalid, 'input--valid': valid }"
      :type="inputType"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :aria-label="ariaLabel"
      :aria-invalid="invalid || undefined"
      @input="onInput"
      @keyup.enter="emit('enter', String(modelValue))"
    >
    <button
      v-if="password"
      class="input__action"
      type="button"
      :aria-label="showPassword ? '隐藏密码' : '显示密码'"
      @click="showPassword = !showPassword"
    >
      <LumaIcon :name="showPassword ? 'eye-off' : 'eye'" />
    </button>
    <span v-else-if="trailingIcon" class="input__icon" style="left:auto;right:12px" aria-hidden="true">
      <LumaIcon :name="trailingIcon" />
    </span>
  </div>
</template>
