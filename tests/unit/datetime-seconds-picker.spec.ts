import { afterEach, describe, expect, it, vi } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { nextTick } from "vue";
import LumaDateTimeSecondsPicker from "@/components/form/LumaDateTimeSecondsPicker.vue";
import {
  DateTimeSecondsPicker as DateTimeSecondsPickerExport,
  LumaDateTimeSecondsPicker as LumaDateTimeSecondsPickerExport
} from "@/index";

interface PickerProps {
  ariaLabel?: string;
  clearable?: boolean;
  max?: string;
  min?: string;
  modelValue?: string;
}

const mountedWrappers: VueWrapper[] = [];

function mountPicker(overrides: PickerProps = {}) {
  const wrapper = mount(LumaDateTimeSecondsPicker, {
    attachTo: document.body,
    props: {
      modelValue: "2025-05-20 09:30:15",
      ...overrides
    }
  });
  mountedWrappers.push(wrapper);
  return wrapper;
}

async function openPanel(wrapper: VueWrapper) {
  await wrapper.find(".luma-dt-trigger").trigger("click");
  await nextTick();
  expect(wrapper.find(".luma-dt-panel").isVisible()).toBe(true);
}

function findDay(wrapper: VueWrapper, day: number) {
  return wrapper
    .findAll(".calendar__day:not(.is-muted)")
    .find((node) => node.text() === String(day));
}

function findTimeOption(wrapper: VueWrapper, unitLabel: string, value: number) {
  return wrapper.findAll(
    `[aria-label="${unitLabel}"] .luma-dt-time__option`
  )[value];
}

function findQuickButton(wrapper: VueWrapper, text: string) {
  return wrapper.findAll(".luma-dt-quick").find((node) => node.text() === text)!;
}

afterEach(() => {
  while (mountedWrappers.length) mountedWrappers.pop()!.unmount();
  vi.useRealTimers();
});

describe("LumaDateTimeSecondsPicker", () => {
  it("is exported from the library entry under both names", () => {
    expect(LumaDateTimeSecondsPickerExport).toBe(LumaDateTimeSecondsPicker);
    expect(DateTimeSecondsPickerExport).toBe(LumaDateTimeSecondsPicker);
  });

  it("selects a date and second-level time through v-model", async () => {
    const wrapper = mountPicker();
    expect(wrapper.find(".luma-dt-trigger__date").text()).toBe("2025-05-20");
    expect(wrapper.find(".luma-dt-trigger__time").text()).toBe("09:30:15");

    await openPanel(wrapper);
    expect(wrapper.find(".calendar__head").text()).toContain("2025 年 5 月");
    expect(findDay(wrapper, 20)!.classes()).toContain("is-selected");

    await wrapper.find('[aria-label="下个月"]').trigger("click");
    expect(wrapper.find(".calendar__head").text()).toContain("2025 年 6 月");
    await wrapper.find('[aria-label="上个月"]').trigger("click");
    expect(wrapper.find(".calendar__head").text()).toContain("2025 年 5 月");

    await findDay(wrapper, 24)!.trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-24 09:30:15"
    ]);
    await wrapper.setProps({ modelValue: "2025-05-24 09:30:15" });

    await findTimeOption(wrapper, "小时", 12).trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-24 12:30:15"
    ]);
    await wrapper.setProps({ modelValue: "2025-05-24 12:30:15" });

    await findTimeOption(wrapper, "分钟", 45).trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-24 12:45:15"
    ]);
    await wrapper.setProps({ modelValue: "2025-05-24 12:45:15" });

    await findTimeOption(wrapper, "秒", 30).trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-24 12:45:30"
    ]);
    await wrapper.setProps({ modelValue: "2025-05-24 12:45:30" });

    expect(wrapper.find(".luma-dt-trigger__date").text()).toBe("2025-05-24");
    expect(wrapper.find(".luma-dt-trigger__time").text()).toBe("12:45:30");
    expect(findTimeOption(wrapper, "秒", 30).classes()).toContain("is-selected");
  });

  it("applies quick actions with second precision", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2025, 4, 20, 10, 11, 12));
    const wrapper = mountPicker();
    await openPanel(wrapper);

    await findQuickButton(wrapper, "此刻").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-20 10:11:12"
    ]);

    await findQuickButton(wrapper, "今天 18:00:00").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-20 18:00:00"
    ]);

    await findQuickButton(wrapper, "明天 09:00:00").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-21 09:00:00"
    ]);
  });

  it("rolls the date over month boundaries for tomorrow", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2025, 4, 31, 23, 59, 59));
    const wrapper = mountPicker({ modelValue: "2025-05-31 12:00:00" });
    await openPanel(wrapper);

    await findQuickButton(wrapper, "明天 09:00:00").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-06-01 09:00:00"
    ]);
  });

  it("confirms and clears the value", async () => {
    const wrapper = mountPicker();
    await openPanel(wrapper);

    await wrapper.find(".luma-dt-done").trigger("click");
    expect(wrapper.emitted("confirm")?.at(-1)).toEqual([
      "2025-05-20 09:30:15"
    ]);
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
    expect(wrapper.find(".luma-dt-panel").isVisible()).toBe(false);

    await openPanel(wrapper);
    await wrapper.find(".luma-dt-clear").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([""]);
    expect(wrapper.emitted("clear")).toHaveLength(1);
    expect(wrapper.find(".luma-dt-panel").isVisible()).toBe(false);
  });

  it("hides the clear action when clearable is false", async () => {
    const wrapper = mountPicker({ clearable: false });
    await openPanel(wrapper);
    expect(wrapper.find(".luma-dt-clear").exists()).toBe(false);
  });

  it("validates calendar dates and time bounds", async () => {
    const wrapper = mountPicker({ modelValue: "2025-02-29 10:00:00" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBe("true");

    await wrapper.setProps({ modelValue: "2024-02-29 23:59:59" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBeUndefined();
    expect(wrapper.find(".luma-dt-trigger__time").text()).toBe("23:59:59");

    await wrapper.setProps({ modelValue: "2025-05-20 24:00:00" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBe("true");

    await wrapper.setProps({ modelValue: "2025-05-20 23:60:00" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBe("true");

    await wrapper.setProps({ modelValue: "2025-05-20 23:59:60" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBe("true");

    await wrapper.setProps({ modelValue: "2025-13-01 00:00:00" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBe("true");

    await wrapper.setProps({ modelValue: "2025-05-20" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBeUndefined();
    expect(wrapper.find(".luma-dt-trigger__time").text()).toBe("00:00:00");
  });

  it("falls back to a clamped current time for invalid values", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2025, 4, 20, 9, 0, 0));
    const wrapper = mountPicker({
      modelValue: "2025-02-30 10:00:00",
      min: "2025-05-20 10:00:00"
    });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBe("true");
    expect(wrapper.find(".luma-dt-trigger__date").text()).toBe("2025-05-20");
    expect(wrapper.find(".luma-dt-trigger__time").text()).toBe("10:00:00");

    await openPanel(wrapper);
    await findDay(wrapper, 21)!.trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-21 10:00:00"
    ]);
  });

  it("enforces min and max date and time boundaries", async () => {
    const wrapper = mountPicker({
      modelValue: "2025-05-21 09:00:00",
      min: "2025-05-20 10:30:15",
      max: "2025-05-22 18:30:45"
    });
    await openPanel(wrapper);

    expect(findDay(wrapper, 19)!.attributes("disabled")).toBeDefined();
    expect(findDay(wrapper, 20)!.attributes("disabled")).toBeUndefined();
    expect(findDay(wrapper, 22)!.attributes("disabled")).toBeUndefined();
    expect(findDay(wrapper, 23)!.attributes("disabled")).toBeDefined();

    await findDay(wrapper, 20)!.trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-20 10:30:15"
    ]);
    await wrapper.setProps({ modelValue: "2025-05-20 10:30:15" });

    expect(findTimeOption(wrapper, "小时", 9).attributes("disabled")).toBeDefined();
    expect(findTimeOption(wrapper, "小时", 10).attributes("disabled")).toBeUndefined();
    expect(findTimeOption(wrapper, "分钟", 29).attributes("disabled")).toBeDefined();
    expect(findTimeOption(wrapper, "分钟", 30).attributes("disabled")).toBeUndefined();
    expect(findTimeOption(wrapper, "秒", 14).attributes("disabled")).toBeDefined();
    expect(findTimeOption(wrapper, "秒", 15).attributes("disabled")).toBeUndefined();

    await findDay(wrapper, 22)!.trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-22 10:30:15"
    ]);
    await wrapper.setProps({ modelValue: "2025-05-22 10:30:15" });

    expect(findTimeOption(wrapper, "小时", 18).attributes("disabled")).toBeUndefined();
    expect(findTimeOption(wrapper, "小时", 19).attributes("disabled")).toBeDefined();
    await findTimeOption(wrapper, "小时", 18).trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-22 18:30:15"
    ]);
    await wrapper.setProps({ modelValue: "2025-05-22 18:30:15" });

    expect(findTimeOption(wrapper, "分钟", 30).attributes("disabled")).toBeUndefined();
    expect(findTimeOption(wrapper, "分钟", 31).attributes("disabled")).toBeDefined();
    expect(findTimeOption(wrapper, "秒", 45).attributes("disabled")).toBeUndefined();
    expect(findTimeOption(wrapper, "秒", 46).attributes("disabled")).toBeDefined();
    await findTimeOption(wrapper, "秒", 45).trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([
      "2025-05-22 18:30:45"
    ]);
  });

  it("treats date-only bounds inclusively and flags out-of-range values", async () => {
    const wrapper = mountPicker({
      modelValue: "2025-05-22 23:59:59",
      min: "2025-05-20",
      max: "2025-05-22"
    });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBeUndefined();

    await wrapper.setProps({ modelValue: "2025-05-23 00:00:00" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBe("true");

    await wrapper.setProps({ modelValue: "2025-05-19 23:59:59" });
    expect(wrapper.find(".luma-dt-trigger").attributes("aria-invalid")).toBe("true");
  });

  it("closes on Escape and outside pointerdown", async () => {
    const wrapper = mountPicker();
    await openPanel(wrapper);

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await nextTick();
    expect(wrapper.find(".luma-dt-panel").isVisible()).toBe(false);

    await openPanel(wrapper);
    document.body.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    await nextTick();
    expect(wrapper.find(".luma-dt-panel").isVisible()).toBe(false);
  });
});
