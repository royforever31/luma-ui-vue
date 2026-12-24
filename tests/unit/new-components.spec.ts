import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import LumaPageHeader from "@/components/ui/LumaPageHeader.vue";
import LumaHeroPanel from "@/components/ui/LumaHeroPanel.vue";
import LumaTableFilterBar from "@/components/ui/LumaTableFilterBar.vue";
import LumaCalendar from "@/components/ui/LumaCalendar.vue";
import LumaList from "@/components/ui/LumaList.vue";
import LumaListItem from "@/components/ui/LumaListItem.vue";
import LumaOtpInput from "@/components/form/LumaOtpInput.vue";
import LumaKanbanBoard from "@/components/ui/LumaKanbanBoard.vue";
import LumaPriceCard from "@/components/ui/LumaPriceCard.vue";
import LumaMediaCard from "@/components/ui/LumaMediaCard.vue";

describe("shared layout & template components", () => {
  it("renders page header and hero panel slots", () => {
    const header = mount(LumaPageHeader, { props: { eyebrow: "Layouts", title: "页面布局", description: "说明" }, slots: { actions: "<button>操作</button>" } });
    expect(header.text()).toContain("页面布局");
    expect(header.find(".luma-page-header__actions").exists()).toBe(true);
    const hero = mount(LumaHeroPanel, { props: { title: "摘要" }, slots: { aside: "<span>右侧</span>" } });
    expect(hero.find(".luma-hero-panel__aside").text()).toBe("右侧");
  });

  it("emits filter bar actions", async () => {
    const wrapper = mount(LumaTableFilterBar, { props: { columns: [{ key: "name", label: "名称" }] } });
    expect(wrapper.find(".luma-filter-bar__spacer").exists()).toBe(true);
    expect(wrapper.find(".luma-filter-bar__fields").exists()).toBe(true);
    await wrapper.find(".tpl-filter-actions .btn").trigger("click");
    expect(wrapper.emitted("query")).toHaveLength(1);
  });

  it("renders calendar cells and selects a date", async () => {
    const wrapper = mount(LumaCalendar, { props: { month: "2025-05", modelValue: "2025-05-24", today: "2025-05-24", events: [{ date: "2025-05-24", tone: "brand" }] } });
    const cells = wrapper.findAll(".luma-calendar__cell");
    expect(cells.length).toBeGreaterThanOrEqual(28);
    const target = cells.find((cell) => cell.attributes("aria-label") === "2025-05-12");
    await target!.trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["2025-05-12"]);
  });

  it("renders list items and emits clicks", async () => {
    const list = mount(LumaList, { slots: { default: "<div />" } });
    expect(list.find(".luma-list").exists()).toBe(true);
    const item = mount(LumaListItem, { props: { clickable: true }, slots: { title: "标题", description: "描述" } });
    await item.trigger("click");
    expect(item.emitted("click")).toHaveLength(1);
  });

  it("handles otp input digits", async () => {
    const wrapper = mount(LumaOtpInput, { props: { modelValue: "", length: 4 } });
    const inputs = wrapper.findAll("input");
    expect(inputs).toHaveLength(4);
    await inputs[0].setValue("8");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["8"]);
  });

  it("renders kanban columns and emits add/move", async () => {
    const wrapper = mount(LumaKanbanBoard, {
      props: { columns: [{ key: "todo", title: "待处理" }, { key: "doing", title: "进行中" }], cards: [{ id: 1, column: "todo" }] },
      slots: { card: "<span class=\"card-title\">卡片</span>" }
    });
    expect(wrapper.findAll(".tpl-kanban-col")).toHaveLength(2);
    expect(wrapper.find(".card-title").text()).toBe("卡片");
    await wrapper.find(".tpl-kanban-col__head .icon-btn").trigger("click");
    expect(wrapper.emitted("add")?.[0]).toEqual(["todo"]);
  });

  it("renders price card features and action", async () => {
    const wrapper = mount(LumaPriceCard, { props: { name: "团队版", price: "¥199", features: ["无限计划"], actionLabel: "开始试用" } });
    expect(wrapper.text()).toContain("团队版");
    expect(wrapper.text()).toContain("无限计划");
    await wrapper.find(".luma-price-card__action .btn").trigger("click");
    expect(wrapper.emitted("action")).toHaveLength(1);
  });

  it("emits media card selection, like, preview and download", async () => {
    const wrapper = mount(LumaMediaCard, {
      props: { title: "主视觉", subtitle: "S-01 · 抖音", ratio: "9:16", tag: "视频", selected: false, liked: false }
    });
    expect(wrapper.findAll(".luma-media-card__check .check__box")).toHaveLength(1);
    await wrapper.find(".luma-media-card__check .check__input").setValue(true);
    expect(wrapper.emitted("update:selected")?.[0]).toEqual([true]);
    await wrapper.find(".luma-media-card__like").trigger("click");
    expect(wrapper.emitted("update:liked")?.[0]).toEqual([true]);
    await wrapper.find(".luma-media-card__overlay button").trigger("click");
    expect(wrapper.emitted("preview")).toHaveLength(1);
    await wrapper.findAll(".luma-media-card__overlay button")[1].trigger("click");
    expect(wrapper.emitted("download")).toHaveLength(1);
  });
});
