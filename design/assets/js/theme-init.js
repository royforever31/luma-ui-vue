/* ==========================================================================
   Luma Design System · theme-init.js
   在 CSS 绘制前恢复主色与明暗主题，避免页面闪烁。
   优先级：URL 参数 > localStorage > 默认值（teal / 跟随系统）
   ========================================================================== */
(function () {
  "use strict";

  var PRIMARIES = ["teal", "terracotta", "ocean", "moss", "graphite", "violet"];
  var DEFAULT_PRIMARY = "teal";
  var root = document.documentElement;

  function readStore(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  var query = {};
  try {
    query = new URLSearchParams(window.location.search);
  } catch (e) {}

  var primary = query.get("primary") || readStore("luma-primary") || DEFAULT_PRIMARY;
  if (PRIMARIES.indexOf(primary) === -1) primary = DEFAULT_PRIMARY;

  var pref = query.get("theme") || readStore("luma-theme") || "system";
  if (pref !== "light" && pref !== "dark" && pref !== "system") pref = "system";

  var theme = pref;
  if (pref === "system") {
    var prefersDark = false;
    try {
      prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch (e) {}
    theme = prefersDark ? "dark" : "light";
  }

  root.setAttribute("data-primary", primary);
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-theme-pref", pref);
  root.classList.add("is-loading");

  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0D0F1B" : "#F5F5FC");

  // JS 初始化失败的兜底：最多 3 秒后恢复页面交互
  window.setTimeout(function () {
    if (!root.classList.contains("is-loaded")) {
      root.classList.remove("is-loading");
      root.classList.add("is-loaded");
    }
  }, 3000);
})();
