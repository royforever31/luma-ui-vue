import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: () => import("@/views/HomeView.vue"), meta: { title: "总览 · Luma", page: "home" } },
    { path: "/foundations", name: "foundations", component: () => import("@/views/FoundationsView.vue"), meta: { title: "设计基础 · Luma", page: "foundations" } },
    { path: "/components", name: "components", component: () => import("@/views/ComponentsView.vue"), meta: { title: "组件库 · Luma", page: "components" } },
    { path: "/layouts", name: "layouts", component: () => import("@/views/LayoutsView.vue"), meta: { title: "页面布局 · Luma", page: "layouts" } },
    { path: "/templates", name: "templates", component: () => import("@/views/TemplatesView.vue"), meta: { title: "更多页面模板 · Luma", page: "layouts" } },
    { path: "/:pathMatch(.*)*", redirect: "/" }
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return new Promise((resolve) => {
        window.setTimeout(() => resolve({ el: to.hash, top: 96, behavior: "smooth" }), 120);
      });
    }
    return { top: 0 };
  }
});

router.afterEach((to) => {
  if (typeof document !== "undefined") {
    document.title = (to.meta.title as string) || "Luma · 柔光渐层";
    document.body.dataset.page = (to.meta.page as string) || "home";
  }
});

export default router;
