<script setup lang="ts">
import { computed, ref } from "vue";
import LumaIcon from "../ui/LumaIcon.vue";

defineOptions({ inheritAttrs: false });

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
  clearable?: boolean;
  maxlength?: number;
  showCount?: boolean;
}>(), {
  modelValue: "",
  type: "text",
  disabled: false,
  readonly: false,
  invalid: false,
  valid: false,
  password: false,
  clearable: false,
  showCount: false
});

const emit = defineEmits<{ "update:modelValue": [value: string]; enter: [value: string]; clear: [] }>();
const showPassword = ref(false);
const inputEl = ref<HTMLInputElement | null>(null);
const inputType = computed(() => props.password ? (showPassword.value ? "text" : "password") : props.type);
const hasLeading = computed(() => Boolean(props.leadingIcon));
const hasTrailing = computed(() => Boolean(props.trailingIcon || props.password || (props.clearable && String(props.modelValue).length)));
const countText = computed(() => props.maxlength ? `${String(props.modelValue).length} / ${props.maxlength}` : `${String(props.modelValue).length} 字`);

function onInput(event: Event) {
  emit("update:modelValue", (event.target as HTMLInputElement).value);
}
function clear() {
  emit("update:modelValue", "");
  emit("clear");
  inputEl.value?.focus();
}
</script>

<template>
  <div class="luma-input-field">
    <div class="input-wrap" :class="{ 'input-wrap--leading': hasLeading || $slots.prefix, 'input-wrap--trailing': hasTrailing || $slots.suffix }">
      <LumaIcon v-if="leadingIcon" class="input__icon" :name="leadingIcon" />
      <span v-if="$slots.prefix" class="input__icon luma-input__prefix"><slot name="prefix" /></span>
      <input
        ref="inputEl"
        v-bind="$attrs"
        class="input"
        :class="{ 'input--invalid': invalid, 'input--valid': valid, 'luma-input--with-prefix': !!$slots.prefix }"
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :aria-label="ariaLabel"
        :aria-invalid="invalid || undefined"
        @input="onInput"
        @keyup.enter="emit('enter', String(modelValue))"
      >
      <button v-if="password" class="input__action" type="button" :aria-label="showPassword ? '隐藏密码' : '显示密码'" @click="showPassword = !showPassword">
        <LumaIcon :name="showPassword ? 'eye-off' : 'eye'" />
      </button>
      <button v-else-if="clearable && String(modelValue).length" class="input__action" type="button" aria-label="清除内容" @click="clear">
        <LumaIcon name="x" />
      </button>
      <span v-else-if="trailingIcon" class="input__icon" style="left:auto;right:12px" aria-hidden="true"><LumaIcon :name="trailingIcon" /></span>
      <span v-if="$slots.suffix" class="luma-input__suffix"><slot name="suffix" /></span>
    </div>
    <span v-if="showCount || maxlength" class="luma-input__count">{{ countText }}</span>
  </div>
</template>
