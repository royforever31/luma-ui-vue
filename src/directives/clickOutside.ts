import type { Directive } from "vue";

interface ClickOutsideEl extends HTMLElement {
  __lumaClickOutside?: (event: PointerEvent) => void;
}

export const clickOutside: Directive<ClickOutsideEl, (event: PointerEvent) => void> = {
  mounted(el, binding) {
    el.__lumaClickOutside = (event: PointerEvent) => {
      if (!el.contains(event.target as Node)) binding.value(event);
    };
    document.addEventListener("pointerdown", el.__lumaClickOutside, true);
  },
  updated(el, binding) {
    if (el.__lumaClickOutside) {
      const old = el.__lumaClickOutside;
      document.removeEventListener("pointerdown", old, true);
      el.__lumaClickOutside = (event: PointerEvent) => {
        if (!el.contains(event.target as Node)) binding.value(event);
      };
      document.addEventListener("pointerdown", el.__lumaClickOutside, true);
    }
  },
  unmounted(el) {
    if (el.__lumaClickOutside) document.removeEventListener("pointerdown", el.__lumaClickOutside, true);
  }
};
