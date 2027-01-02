import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick, reactive, ref } from "vue";
import LumaForm from "@/components/form/LumaForm.vue";
import LumaFormItem from "@/components/form/LumaFormItem.vue";
import LumaInput from "@/components/form/LumaInput.vue";
import LumaDatePicker from "@/components/form/LumaDatePicker.vue";
import LumaMultiSelect from "@/components/form/LumaMultiSelect.vue";
import LumaNumberInput from "@/components/form/LumaNumberInput.vue";
import LumaRangeSlider from "@/components/form/LumaRangeSlider.vue";
import LumaTree from "@/components/data/LumaTree.vue";
import LumaTransfer from "@/components/data/LumaTransfer.vue";
import LumaCarousel from "@/components/data/LumaCarousel.vue";
import LumaPagination from "@/components/data/LumaPagination.vue";
import LumaCollapse from "@/components/ui/LumaCollapse.vue";
import LumaTabs from "@/components/ui/LumaTabs.vue";
import LumaSteps from "@/components/ui/LumaSteps.vue";
import LumaImagePreview from "@/components/overlay/LumaImagePreview.vue";
import LumaPopconfirm from "@/components/overlay/LumaPopconfirm.vue";
import LumaDrawer from "@/components/overlay/LumaDrawer.vue";
import LumaModal from "@/components/overlay/LumaModal.vue";
import LumaCommandPalette from "@/components/overlay/LumaCommandPalette.vue";
import LumaResult from "@/components/feedback/LumaResult.vue";
import { showToast, useToast } from "@/composables/toast";

describe("LumaForm validation", () => {
  it("validates required fields and submits valid model", async () => {
    const model = reactive({ name: "", email: "" });
    const wrapper = mount({
      components: { LumaForm, LumaFormItem, LumaInput },
      setup() {
        const formRef = ref<InstanceType<typeof LumaForm> | null>(null);
        const submitted = ref(0);
        const rules = { name: [{ required: true, message: "请输入名称" }], email: [{ pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "邮箱格式不正确" }] };
        return { model, rules, formRef, submitted };
      },
      template: `<LumaForm ref="formRef" :model="model" :rules="rules" @submit="submitted++"><LumaFormItem prop="name" label="名称" required><LumaInput v-model="model.name" /></LumaFormItem><LumaFormItem prop="email" label="邮箱"><LumaInput v-model="model.email" /></LumaFormItem></LumaForm>`
    });
    await wrapper.find("form").trigger("submit");
    await nextTick();
    expect(wrapper.findAll(".luma-form-item.is-error")).toHaveLength(1);
    expect(wrapper.text()).toContain("请输入名称");
    await wrapper.find("input").setValue("测试项目");
    await wrapper.find("form").trigger("submit");
    await nextTick();
    expect((wrapper.vm as unknown as { submitted: number }).submitted).toBe(1);
  });
});

describe("advanced form controls", () => {
  it("DatePicker opens and emits date", async () => {
    const wrapper = mount(LumaDatePicker, { attachTo: document.body, props: { modelValue: "2025-05-20" } });
    await wrapper.find(".select-trigger").trigger("click");
    expect(wrapper.find(".calendar__grid").isVisible()).toBe(true);
    const day = wrapper.findAll(".calendar__day:not(.is-muted)")[0];
    await day.trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]?.[0]).toMatch(/^2025-05-/);
    wrapper.unmount();
  });

  it("NumberInput steps and clamps", async () => {
    const wrapper = mount(LumaNumberInput, { props: { modelValue: 10, min: 0, max: 12, step: 2 } });
    await wrapper.findAll(".luma-number-input__btn")[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([12]);
  });

  it("RangeSlider emits ordered pair", async () => {
    const wrapper = mount(LumaRangeSlider, { props: { modelValue: [20, 60] as [number, number] } });
    const [minInput] = wrapper.findAll("input");
    await minInput.setValue("80");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([[60, 60]]);
  });

  it("MultiSelect toggles options and searches", async () => {
    const wrapper = mount(LumaMultiSelect, { attachTo: document.body, props: { modelValue: ["a"], options: [{ value: "a", label: "抖音" }, { value: "b", label: "小红书" }, { value: "c", label: "视频号" }] } });
    await wrapper.find(".select-trigger").trigger("click");
    await wrapper.find('.luma-multi-select__search input').setValue("小红");
    expect(wrapper.findAll(".menu__item")).toHaveLength(1);
    await wrapper.find(".menu__item").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["a", "b"]]);
    wrapper.unmount();
  });

  it("MultiSelect collapses selected summary and supports bulk actions", async () => {
    const options = [
      { value: "a", label: "抖音" },
      { value: "b", label: "小红书" },
      { value: "c", label: "视频号", description: "微信视频号" },
      { value: "d", label: "B站", description: "哔哩哔哩", disabled: true }
    ];
    const wrapper = mount(LumaMultiSelect, {
      attachTo: document.body,
      props: { modelValue: ["a", "b", "c"], options, selectedUnit: "条成片" }
    });
    expect(wrapper.find(".select-label").text()).toBe("已选 3 条成片 · 抖音、小红书 等");
    expect(wrapper.find(".select-trigger").attributes("title")).toBe("抖音、小红书、视频号");
    await wrapper.find(".select-trigger").trigger("click");
    expect(wrapper.find(".luma-multi-select__count").text()).toBe("已选 3 条成片");
    expect(wrapper.findAll(".luma-multi-select__option small").map((node) => node.text())).toContain("微信视频号");
    await wrapper.setProps({ modelValue: ["a"] });
    await wrapper.find('.luma-multi-select__search input').setValue("小红");
    await wrapper.findAll(".luma-multi-select__foot-btn")[0].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["a", "b"]]);
    await wrapper.find('.luma-multi-select__search input').setValue("");
    await wrapper.findAll(".luma-multi-select__foot-btn")[0].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[1]).toEqual([["a", "b", "c"]]);
    await wrapper.findAll(".luma-multi-select__foot-btn")[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[2]).toEqual([[]]);
    wrapper.unmount();
  });

  it("MultiSelect can hide bulk action footer", () => {
    const wrapper = mount(LumaMultiSelect, {
      props: {
        modelValue: [],
        options: [{ value: "a", label: "抖音" }],
        bulkActions: false
      }
    });
    expect(wrapper.find(".luma-multi-select__foot").exists()).toBe(false);
    wrapper.unmount();
  });
});

describe("advanced data & overlay components", () => {
  it("Tree selects leaf and toggles children", async () => {
    const wrapper = mount(LumaTree, { props: { data: [{ key: "r", label: "根", children: [{ key: "a", label: "子节点" }] }], defaultExpanded: ["r"] } });
    expect(wrapper.findAll(".luma-tree__node")).toHaveLength(2);
    await wrapper.findAll(".luma-tree__node")[0].trigger("click");
    expect(wrapper.findAll(".luma-tree__node")).toHaveLength(1);
    await wrapper.findAll(".luma-tree__node")[0].trigger("click");
    await wrapper.findAll(".luma-tree__node")[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["a"]);
  });

  it("Transfer moves checked items", async () => {
    const wrapper = mount(LumaTransfer, { props: { data: [{ key: "a", label: "A" }, { key: "b", label: "B" }], modelValue: ["b"] } });
    await wrapper.find('input[type="checkbox"]').setValue(true);
    await wrapper.findAll(".luma-transfer__actions .btn")[0].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["b", "a"]]);
  });

  it("Carousel navigates and emits index", async () => {
    const wrapper = mount(LumaCarousel, { props: { items: [{ key: "1", title: "一" }, { key: "2", title: "二" }] } });
    await wrapper.find(".luma-carousel__nav.is-next").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([1]);
  });

  it("Pagination supports simple mode and size changer", async () => {
    const simple = mount(LumaPagination, { props: { modelValue: 1, total: 5, simple: true } });
    expect(simple.text()).toContain("第 1 / 5 页");
    await simple.find('[aria-label="下一页"]').trigger("click");
    expect(simple.emitted("update:modelValue")?.[0]).toEqual([2]);
    const full = mount(LumaPagination, { attachTo: document.body, props: { modelValue: 1, total: 5, pageSize: 10, showTotal: true, totalItems: 42, showSizeChanger: true, showJumper: true } });
    expect(full.find(".luma-pagination__select-trigger").text()).toContain("每页 10 条");
    expect(full.find(".luma-pagination__group").exists()).toBe(false);
    await full.find(".luma-pagination__select-trigger").trigger("click");
    const items = document.querySelectorAll<HTMLButtonElement>(".luma-pagination__menu .menu__item");
    expect(items.length).toBe(3);
    expect(items[0].textContent).toContain("每页 10 条");
    expect(items[1].textContent).toContain("每页 20 条");
    items[1].click();
    expect(full.emitted("update:pageSize")?.[0]).toEqual([20]);
    full.unmount();
  });

  it("Pagination jump input submits on enter/blur and clamps to range", async () => {
    const wrapper = mount(LumaPagination, { attachTo: document.body, props: { modelValue: 1, total: 12, showJumper: true } });
    const input = wrapper.find<HTMLInputElement>(".luma-pagination__jump-input");
    expect(input.element.value).toBe("1");
    await input.setValue("5abc");
    expect(input.element.value).toBe("5");
    await input.trigger("keydown.enter");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([5]);
    await input.setValue("99");
    await input.trigger("blur");
    expect(wrapper.emitted("update:modelValue")?.[1]).toEqual([12]);
    wrapper.unmount();
  });

  it("Collapse toggles and respects accordion", async () => {
    const wrapper = mount(LumaCollapse, { props: { items: [{ key: "a", title: "A", content: "alpha" }, { key: "b", title: "B", content: "beta" }], modelValue: ["a"], accordion: true } });
    await wrapper.findAll(".luma-collapse__head")[1].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["b"]]);
  });

  it("Tabs supports card variant and close/add events", async () => {
    const wrapper = mount(LumaTabs, { props: { modelValue: "a", options: [{ value: "a", label: "A", closable: true }, { value: "b", label: "B" }], variant: "card", addable: true } });
    expect(wrapper.classes()).toContain("tabs--card");
    await wrapper.find(".tab__close").trigger("click");
    expect(wrapper.emitted("close")?.[0]).toEqual(["a"]);
    await wrapper.find(".tab__add").trigger("click");
    expect(wrapper.emitted("add")).toHaveLength(1);
  });

  it("Steps clickable area excludes connector line", async () => {
    const wrapper = mount(LumaSteps, { props: { clickable: true, steps: [{ title: "第一步", state: "active" }, { title: "第二步" }, { title: "第三步" }] } });
    await wrapper.findAll(".step__line")[0].trigger("click");
    expect(wrapper.emitted("step-click")).toBeUndefined();
    await wrapper.findAll(".step__main")[1].trigger("click");
    expect(wrapper.emitted("step-click")?.[0]?.[0]).toBe(1);
    await wrapper.findAll(".step__main")[2].trigger("click");
    expect(wrapper.emitted("step-click")?.[1]?.[0]).toBe(2);
  });

  it("Media viewer supports image/video/audio/text and 10%-500% zoom", async () => {
    const items = [
      { src: "/media/gallery-1.svg", title: "图片一" },
      { src: "/media/sample-video.mp4", title: "视频", type: "video" as const },
      { src: "/media/sample-audio.mp3", title: "音频", type: "audio" as const },
      { content: "示例文本内容", title: "文本", type: "text" as const }
    ];
    const wrapper = mount(LumaImagePreview, { attachTo: document.body, props: { open: true, images: items } });
    await nextTick();
    const root = document.querySelector(".luma-image-preview")!;
    expect(root).toBeTruthy();
    const range = root.querySelector<HTMLInputElement>(".luma-viewer__zoom-range")!;
    expect(range.min).toBe("0.1");
    expect(range.max).toBe("5");
    expect(root.querySelectorAll(".luma-viewer__thumb")).toHaveLength(4);
    expect(root.querySelector(".luma-viewer__title b")?.textContent).toBe("图片一");
    // zoom to 500%
    range.value = "5";
    range.dispatchEvent(new Event("input", { bubbles: true }));
    await nextTick();
    expect(root.querySelector(".luma-viewer__zoom-value")?.textContent).toBe("500%");
    // next to video
    root.querySelector<HTMLButtonElement>(".luma-image-preview__nav.is-next")!.click();
    await nextTick();
    expect(root.querySelector(".luma-viewer__video")).toBeTruthy();
    expect(root.querySelector(".luma-viewer__zoom-range")).toBeNull();
    // next to audio, then text
    root.querySelector<HTMLButtonElement>(".luma-image-preview__nav.is-next")!.click();
    await nextTick();
    expect(root.querySelector(".luma-viewer__audio")).toBeTruthy();
    root.querySelector<HTMLButtonElement>(".luma-image-preview__nav.is-next")!.click();
    await nextTick();
    expect(root.querySelector(".luma-viewer__text")?.textContent).toContain("示例文本内容");
    expect(root.querySelector(".luma-viewer__zoom-range")).toBeTruthy();
    // Escape closes
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await nextTick();
    expect(wrapper.emitted("update:open")?.[0]).toEqual([false]);
    wrapper.unmount();
  });

  it("Popconfirm emits confirm and closes", async () => {
    const wrapper = mount(LumaPopconfirm, { attachTo: document.body, props: { title: "确认？" }, slots: { trigger: `<template #trigger="{ toggle }"><button class="trigger" @click="toggle">删除</button></template>`, default: `<template #default><span>内容</span></template>` } });
    await wrapper.find(".trigger").trigger("click");
    await wrapper.find(".luma-popconfirm__actions .btn--danger").trigger("click");
    expect(wrapper.emitted("confirm")).toHaveLength(1);
    wrapper.unmount();
  });

  it("Modal and Drawer reflect open state and placement", async () => {
    const modal = mount(LumaModal, { attachTo: document.body, props: { open: true, title: "测试弹窗", size: "fullscreen" } });
    await nextTick();
    expect(document.querySelector("dialog.modal.modal--fullscreen")).toBeTruthy();
    modal.unmount();
    const drawer = mount(LumaDrawer, { attachTo: document.body, props: { open: true, title: "测试抽屉", placement: "left", size: "lg" } });
    await nextTick();
    expect(document.querySelector("dialog.drawer.drawer--left.drawer--lg")).toBeTruthy();
    drawer.unmount();
  });

  it("Command palette filters and selects commands", async () => {
    const wrapper = mount(LumaCommandPalette, { attachTo: document.body, props: { open: true, commands: [{ id: "a", label: "打开组件库", group: "页面" }, { id: "b", label: "切换深色模式", group: "操作" }] } });
    await nextTick();
    const input = document.querySelector<HTMLInputElement>(".luma-command__search input")!;
    input.value = "深色";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await nextTick();
    expect(document.querySelectorAll(".luma-command__item")).toHaveLength(1);
    document.querySelector<HTMLButtonElement>(".luma-command__item")!.click();
    await nextTick();
    expect(wrapper.emitted("select")?.[0]?.[0]).toMatchObject({ id: "b" });
    wrapper.unmount();
  });

  it("Result renders presets by status", () => {
    const wrapper = mount(LumaResult, { props: { status: "404" } });
    expect(wrapper.text()).toContain("404");
    expect(wrapper.text()).toContain("页面不存在");
  });

  it("Toast supports action and stays in queue", async () => {
    const before = useToast().toasts.length;
    let clicked = 0;
    showToast({ title: "带操作", message: "可撤销", action: { label: "撤销", onClick: () => { clicked++; } }, duration: 5000 });
    expect(useToast().toasts.length).toBe(before + 1);
    const last = useToast().toasts[useToast().toasts.length - 1];
    expect(last.action?.label).toBe("撤销");
    last.action?.onClick?.();
    expect(clicked).toBe(1);
  });
});
