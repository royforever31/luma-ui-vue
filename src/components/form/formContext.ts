import type { InjectionKey } from "vue";

export interface FormRule {
  required?: boolean;
  message?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  validator?: (value: unknown, model: Record<string, unknown>) => string | true | void;
}

export interface FormItemHandle {
  prop: string;
  validate: () => boolean;
  clear: () => void;
}

export interface FormContext {
  model: Record<string, unknown>;
  rules: Record<string, FormRule[]>;
  items: Map<string, FormItemHandle>;
  register: (item: FormItemHandle) => void;
  unregister: (item: FormItemHandle) => void;
  validateField: (prop: string, value?: unknown) => boolean;
}

export const FormKey: InjectionKey<FormContext> = Symbol("luma-form");

export function getValueByPath(source: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce<unknown>((current, key) => {
    if (current && typeof current === "object") return (current as Record<string, unknown>)[key];
    return undefined;
  }, source);
}

export function validateValue(value: unknown, rules: FormRule[], model: Record<string, unknown>): string {
  const empty = value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0);
  for (const rule of rules) {
    if (rule.required && empty) return rule.message || "此项为必填项";
    if (!empty) {
      if (rule.min !== undefined && typeof value === "string" && value.length < rule.min) return rule.message || `至少输入 ${rule.min} 个字符`;
      if (rule.min !== undefined && typeof value === "number" && value < rule.min) return rule.message || `不能小于 ${rule.min}`;
      if (rule.max !== undefined && typeof value === "string" && value.length > rule.max) return rule.message || `最多输入 ${rule.max} 个字符`;
      if (rule.max !== undefined && typeof value === "number" && value > rule.max) return rule.message || `不能大于 ${rule.max}`;
      if (rule.pattern && typeof value === "string" && !rule.pattern.test(value)) return rule.message || "格式不正确";
    }
    if (rule.validator) {
      const result = rule.validator(value, model);
      if (typeof result === "string") return result;
    }
  }
  return "";
}
