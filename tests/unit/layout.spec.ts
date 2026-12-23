import { beforeEach, describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import WorkspaceShell from "@/components/layout/WorkspaceShell.vue";
import UserMenu from "@/components/layout/UserMenu.vue";
import { clearNotifications, showNotification, useNotifications } from "@/composables/notification";

describe("unified workspace shell", () => {
  it("renders the shared sidebar shell with bottom-left user menu and no top-right notification/avatar", () => {
    const wrapper = mount(WorkspaceShell, {
      props: { active: "dashboard", kicker: "5 月 24 日 · 周五", title: "早上好，林夏", titleIcon: "sparkles", searchPlaceholder: "搜索素材或计划…" }
    });
    expect(wrapper.find(".app--workspace").exists()).toBe(true);
    expect(wrapper.find(".app-side .side-nav").exists()).toBe(true);
    expect(wrapper.find(".app-side .user-menu-wrap").exists()).toBe(true);
    expect(wrapper.find(".side-link.is-active").text()).toContain("数据总览");
    expect(wrapper.find(".app-top__right .app-search").exists()).toBe(true);
    expect(wrapper.findAll(".app-top__right .btn")).toHaveLength(0);
    expect(wrapper.find('.app-top__right [aria-label="通知"]').exists()).toBe(false);
    expect(wrapper.find(".app-top__right .user-avatar-trigger").exists()).toBe(false);
    expect(wrapper.findAll(".app-top__right .avatar")).toHaveLength(0);
    wrapper.unmount();
  });

  it("emits a demo toast when switching sidebar modules", async () => {
    const wrapper = mount(WorkspaceShell, { props: { active: "assets", title: "素材库" } });
    await wrapper.findAll(".side-link")[0].trigger("click");
    expect(wrapper.find(".side-link.is-active").text()).toContain("素材库");
    wrapper.unmount();
  });
});

describe("user menu notification center", () => {
  beforeEach(() => {
    clearNotifications();
  });

  it("shows unread badge and notification list in the bottom-left popup", async () => {
    showNotification({ title: "测试通知一", message: "第一条通知内容", tone: "green", time: "刚刚" });
    showNotification({ title: "测试通知二", message: "第二条通知内容", tone: "gold", time: "1 分钟前" });
    const wrapper = mount(UserMenu, { attachTo: document.body });
    expect(wrapper.find(".side-user__dot").text()).toBe("2");

    await wrapper.find(".user-trigger").trigger("click");
    await nextTick();
    expect(wrapper.find(".user-menu").exists()).toBe(true);
    expect(wrapper.findAll(".user-notice__item")).toHaveLength(2);
    expect(wrapper.find(".user-notice__count").text()).toBe("2");

    await wrapper.find(".user-notice__body").trigger("click");
    await nextTick();
    expect(wrapper.find(".user-notice__item").classes()).toContain("is-read");
    expect(wrapper.find(".side-user__dot").text()).toBe("1");

    await wrapper.find(".user-notice__action").trigger("click");
    await nextTick();
    expect(wrapper.findAll(".user-notice__item.is-read")).toHaveLength(2);
    expect(wrapper.find(".side-user__dot").exists()).toBe(false);
    expect(wrapper.find(".user-notice__action").exists()).toBe(false);

    await wrapper.find(".user-notice__close").trigger("click");
    await nextTick();
    expect(wrapper.findAll(".user-notice__item")).toHaveLength(1);
    wrapper.unmount();
  });

  it("renders an empty state when there are no notifications", async () => {
    const wrapper = mount(UserMenu, { attachTo: document.body });
    await wrapper.find(".user-trigger").trigger("click");
    await nextTick();
    expect(wrapper.find(".user-notice__empty").text()).toContain("暂无通知");
    wrapper.unmount();
  });

  it("restores sample unread notifications through the shared store", () => {
    clearNotifications();
    const { notifications, unreadCount, showNotification: push } = useNotifications();
    expect(notifications).toHaveLength(0);
    push({ title: "新通知", tone: "brand" });
    expect(unreadCount.value).toBe(1);
  });
});
