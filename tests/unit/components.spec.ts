import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import LumaButton from "@/components/ui/LumaButton.vue";
import LumaIconButton from "@/components/ui/LumaIconButton.vue";
import LumaSplitButton from "@/components/ui/LumaSplitButton.vue";
import LumaSegmented from "@/components/ui/LumaSegmented.vue";
import LumaTabs from "@/components/ui/LumaTabs.vue";
import LumaCheckbox from "@/components/form/LumaCheckbox.vue";
import LumaStepper from "@/components/form/LumaStepper.vue";
import LumaSelect from "@/components/form/LumaSelect.vue";
import LumaSlider from "@/components/form/LumaSlider.vue";
import LumaDateRange from "@/components/form/LumaDateRange.vue";
import LumaTimeRange from "@/components/form/LumaTimeRange.vue";
import LumaDataTable from "@/components/data/LumaDataTable.vue";
import LumaPagination from "@/components/data/LumaPagination.vue";
import LumaKpiExt from "@/components/data/LumaKpiExt.vue";
import { showToast } from "@/composables/toast";
import { iconNames } from "@/icons/icons";

describe("LumaIcon", () => {
  it("defines the key icon used by activation-code actions", () => {
    expect(iconNames).toContain("key");
  });
});

describe("LumaButton", () => {
  it("renders variants and blocks click while loading", async () => {
    const wrapper = mount(LumaButton, { props: { variant: "gold", loading: true }, slots: { default: "保存" } });
    expect(wrapper.classes()).toContain("btn--gold");
    expect(wrapper.classes()).toContain("is-loading");
    await wrapper.trigger("click");
    expect(wrapper.emitted("click")).toBeUndefined();
  });

  it("emits click when enabled", async () => {
    const wrapper = mount(LumaButton, { slots: { default: "确认" } });
    await wrapper.trigger("click");
    expect(wrapper.emitted("click")).toHaveLength(1);
  });
});

describe("LumaIconButton & LumaSplitButton", () => {
  it("renders notification dot as child element so tooltip pseudo-elements stay free", () => {
    const wrapper = mount(LumaIconButton, { props: { icon: "bell", label: "通知", dot: true, tooltip: "3 条未读通知" } });
    expect(wrapper.find(".icon-btn__dot").exists()).toBe(true);
    expect(wrapper.classes()).not.toContain("has-dot");
    expect(wrapper.attributes("data-tip")).toBe("3 条未读通知");
  });

  it("split button renders direct buttons and toggles menu", async () => {
    const wrapper = mount(LumaSplitButton, { attachTo: document.body, props: { label: "导出" }, slots: { default: `<button class="menu__item">导出 CSV</button>` } });
    const root = wrapper.find(".split.dropdown");
    expect(root.exists()).toBe(true);
    expect(root.findAll(":scope > button")).toHaveLength(2);
    const caret = wrapper.find(".split__caret");
    await caret.trigger("click");
    expect(root.classes()).toContain("is-open");
    expect(wrapper.find(".menu").isVisible()).toBe(true);
    wrapper.unmount();
  });
});

describe("LumaSegmented", () => {
  it("switches active option and emits v-model", async () => {
    const wrapper = mount(LumaSegmented, {
      props: { modelValue: "7d", options: [{ value: "7d", label: "近 7 天" }, { value: "30d", label: "近 30 天" }] }
    });
    const buttons = wrapper.findAll(".segmented__btn");
    expect(buttons[0].classes()).toContain("is-active");
    await buttons[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["30d"]);
  });
});

describe("LumaTabs", () => {
  it("supports click and keyboard navigation", async () => {
    const wrapper = mount(LumaTabs, {
      attachTo: document.body,
      props: { modelValue: "a", options: [{ value: "a", label: "概览" }, { value: "b", label: "素材" }, { value: "c", label: "设置" }] }
    });
    const tabs = wrapper.findAll('[role="tab"]');
    await tabs[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["b"]);
    await wrapper.setProps({ modelValue: "b" });
    await tabs[1].trigger("keydown", { key: "End" });
    expect(wrapper.emitted("update:modelValue")?.[1]).toEqual(["c"]);
    wrapper.unmount();
  });
});

describe("form controls", () => {
  it("checkbox updates its model", async () => {
    const wrapper = mount(LumaCheckbox, { props: { modelValue: false }, slots: { default: "自动同步" } });
    await wrapper.find("input").setValue(true);
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([true]);
  });

  it("stepper respects min and max boundaries and supports direct input", async () => {
    const wrapper = mount(LumaStepper, { props: { modelValue: 10, min: 0, max: 100 } });
    const buttons = wrapper.findAll(".stepper__btn");
    await buttons[0].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([9]);
    const input = wrapper.find<HTMLInputElement>(".stepper__input");
    expect(input.element.tagName).toBe("INPUT");
    await input.setValue("200abc");
    expect(input.element.value).toBe("200");
    await input.trigger("keydown", { key: "Enter" });
    expect(wrapper.emitted("update:modelValue")?.[1]).toEqual([100]);
    await input.setValue("abc");
    expect(input.element.value).toBe("");
    await input.trigger("blur");
    expect(input.element.value).toBe("10");
    expect(wrapper.emitted("update:modelValue")).toHaveLength(2);
  });

  it("select opens menu and emits chosen option", async () => {
    const wrapper = mount(LumaSelect, {
      attachTo: document.body,
      props: { modelValue: "all", options: [{ value: "all", label: "全部地区" }, { value: "east", label: "华东地区" }] }
    });
    await wrapper.find(".select-trigger").trigger("click");
    await nextTick();
    const items = wrapper.findAll(".menu__item");
    expect(items).toHaveLength(2);
    await items[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["east"]);
    wrapper.unmount();
  });

  it("slider updates value and CSS fill percentage", async () => {
    const wrapper = mount(LumaSlider, { props: { modelValue: 64, min: 0, max: 100 } });
    const input = wrapper.find("input");
    await input.setValue("80");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([80]);
    await wrapper.setProps({ modelValue: 80 });
    expect(wrapper.find(".range").attributes("style")).toContain("80%");
    expect(wrapper.find(".range-value").text()).toBe("80%");
  });
});

describe("date and time components", () => {
  it("date range applies preset", async () => {
    const wrapper = mount(LumaDateRange, {
      attachTo: document.body,
      props: { modelValue: { start: "2025-05-06", end: "2025-06-15" } }
    });
    await wrapper.find("[data-range-open]").trigger("click");
    expect(wrapper.find(".date-range__menu").isVisible()).toBe(true);
    const preset = wrapper.findAll(".date-range__presets .chip")[0];
    await preset.trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([{ start: "2025-05-18", end: "2025-05-24" }]);
    wrapper.unmount();
  });

  it("date range renders two consecutive months and selects across them", async () => {
    const wrapper = mount(LumaDateRange, {
      attachTo: document.body,
      props: { modelValue: { start: "2025-05-06", end: "2025-06-15" }, referenceDate: "2025-05-24" }
    });
    await wrapper.find("[data-range-open]").trigger("click");
    const months = wrapper.findAll(".date-range__month");
    expect(months).toHaveLength(2);
    const titles = wrapper.findAll(".date-range__title");
    expect(titles[0].text()).toBe("2025 年 5 月");
    expect(titles[1].text()).toBe("2025 年 6 月");
    expect(wrapper.find(".date-range__summary").text()).toContain("共 41 天");
    await wrapper.findAll(".date-range__head .icon-btn")[1].trigger("click");
    expect(wrapper.findAll(".date-range__title")[0].text()).toBe("2025 年 6 月");
    expect(wrapper.findAll(".date-range__title")[1].text()).toBe("2025 年 7 月");
    wrapper.unmount();
  });

  it("date range supports cross-month start and end selection", async () => {
    const wrapper = mount(LumaDateRange, { attachTo: document.body, props: { modelValue: { start: "", end: "" } } });
    await wrapper.find("[data-range-open]").trigger("click");
    const may = wrapper.findAll(".date-range__month")[0];
    const june = wrapper.findAll(".date-range__month")[1];
    await may.find('[aria-label="2025 年 5 月 20 日"]').trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([{ start: "2025-05-20", end: "" }]);
    await wrapper.setProps({ modelValue: { start: "2025-05-20", end: "" } });
    await june.find('[aria-label="2025 年 6 月 10 日"]').trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[1]).toEqual([{ start: "2025-05-20", end: "2025-06-10" }]);
    wrapper.unmount();
   }); it("date range falls back to compact single-month mode when viewport is narrow", async () => {
    const original = window.innerWidth;
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 500 });
    const wrapper = mount(LumaDateRange, { attachTo: document.body, props: { modelValue: { start: "2025-05-06", end: "2025-06-15" } } });
    await wrapper.find("[data-range-open]").trigger("click");
    expect(wrapper.classes()).toContain("is-compact");
    wrapper.unmount();
    Object.defineProperty(window, "innerWidth", { configurable: true, value: original });
  });

  it("time range calculates duration and validates order", async () => {
    const wrapper = mount(LumaTimeRange, { props: { modelValue: { start: "09:30", end: "18:00" } } });
    expect(wrapper.find(".time-range__hint b").text()).toContain("8 小时 30 分钟");
    await wrapper.setProps({ modelValue: { start: "18:00", end: "09:00" } });
    expect(wrapper.find(".time-range__hint b").text()).toContain("晚于");
    expect(wrapper.find(".time-range__hint b").classes()).toContain("is-error");
  });
});

describe("data components", () => {
  it("data table filters rows, supports empty state and selection", async () => {
    const wrapper = mount(LumaDataTable, {
      props: {
        columns: [{ key: "name", label: "素材" }, { key: "platform", label: "平台" }],
        rows: [
          { id: 1, name: "夏日气泡水", platform: "抖音" },
          { id: 2, name: "通勤包开箱", platform: "小红书" }
        ],
        searchKeys: ["name", "platform"]
      }
    });
    expect(wrapper.findAll("tbody tr")).toHaveLength(2);
    const search = wrapper.find('input[type="search"]');
    await search.setValue("气泡水");
    expect(wrapper.findAll("tbody tr")).toHaveLength(1);
    await search.setValue("不存在的关键词");
    expect(wrapper.find(".table-empty").exists()).toBe(true);
    await search.setValue("");
    await wrapper.find('tbody input[type="checkbox"]').setValue(true);
    expect(wrapper.emitted("selection-change")?.at(-1)).toEqual([[1]]);
  });

  it("pagination clamps and emits page changes", async () => {
    const wrapper = mount(LumaPagination, { props: { modelValue: 1, total: 8 } });
    const buttons = wrapper.findAll(".page-btn");
    await buttons[buttons.length - 1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([2]);
    expect(buttons[0].attributes("disabled")).toBeDefined();
  });

  it("extended KPI card exposes replay and renders sparkline", async () => {
    const wrapper = mount(LumaKpiExt, { props: { kind: "spark", label: "近 7 天净成交", value: "¥36,820", bottomLeft: "较上周" } });
    expect(wrapper.find(".kpi-ext__spark").exists()).toBe(true);
    expect(typeof (wrapper.vm as unknown as { replay: () => void }).replay).toBe("function");
  });

  it("toast helper creates an id without throwing", () => {
    const id = showToast({ title: "测试提示", message: "内容", tone: "green", duration: 10 });
    expect(typeof id).toBe("number");
  });
});
