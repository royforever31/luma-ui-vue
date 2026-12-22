/* ==========================================================================
   Luma Design System · app.js
   交互层：轻提示 / 复制 / 标签页 / 下拉选择 / 弹窗抽屉 / 表格筛选 / 全屏预览 /
           上传 / 日历 / 滑块 / 调色板与图标渲染 / 目录滚动高亮
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ------------------------------------------------------------------------
     顶部导航滚动态
     ------------------------------------------------------------------------ */
  var topbar = $(".topbar");
  if (topbar) {
    var onScroll = function () {
      topbar.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     Toast 轻提示
     ------------------------------------------------------------------------ */
  var TOAST_ICONS = {
    brand: "sparkles",
    blue: "info",
    green: "check-circle",
    gold: "alert-triangle",
    red: "alert-circle",
    pink: "bell",
    neutral: "info"
  };
  var toastStack = null;

  function ensureToastStack() {
    if (toastStack && document.body.contains(toastStack)) return toastStack;
    toastStack = $("[data-toast-stack]");
    if (!toastStack) {
      toastStack = document.createElement("div");
      toastStack.className = "toast-stack";
      toastStack.setAttribute("data-toast-stack", "");
      toastStack.setAttribute("aria-live", "polite");
      toastStack.setAttribute("aria-atomic", "false");
      document.body.appendChild(toastStack);
    }
    return toastStack;
  }

  function dismissToast(node) {
    if (!node || node.classList.contains("is-leaving")) return;
    node.classList.add("is-leaving");
    window.setTimeout(function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 220);
  }

  function showToast(options) {
    var opts = options || {};
    var tone = opts.tone || "brand";
    var stack = ensureToastStack();

    while (stack.children.length >= 4) {
      stack.removeChild(stack.firstElementChild);
    }

    var toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("data-tone", tone);
    toast.setAttribute("role", "status");

    var iconWrap = document.createElement("span");
    iconWrap.className = "toast__icon";
    iconWrap.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' + (TOAST_ICONS[tone] || "info") + '"></use></svg>';

    var body = document.createElement("div");
    body.className = "toast__body";
    var title = document.createElement("div");
    title.className = "toast__title";
    title.textContent = opts.title || "操作完成";
    body.appendChild(title);
    if (opts.message) {
      var desc = document.createElement("div");
      desc.className = "toast__desc";
      desc.textContent = opts.message;
      body.appendChild(desc);
    }

    var close = document.createElement("button");
    close.type = "button";
    close.className = "toast__close";
    close.setAttribute("aria-label", "关闭提示");
    close.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg>';
    close.addEventListener("click", function () { dismissToast(toast); });

    toast.appendChild(iconWrap);
    toast.appendChild(body);
    toast.appendChild(close);
    stack.appendChild(toast);

    window.setTimeout(function () { dismissToast(toast); }, opts.duration || 4200);
    return toast;
  }

  window.LumaUI = { toast: showToast };

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-toast-title], [data-toast-message]");
    if (!trigger) return;
    if (trigger.tagName === "A" && trigger.getAttribute("href") && trigger.getAttribute("href") !== "#") return;
    e.preventDefault();
    showToast({
      title: trigger.getAttribute("data-toast-title") || "操作完成",
      message: trigger.getAttribute("data-toast-message") || "",
      tone: trigger.getAttribute("data-toast-tone") || "brand",
      duration: parseInt(trigger.getAttribute("data-toast-duration"), 10) || 4200
    });
  });

  /* ------------------------------------------------------------------------
     复制
     ------------------------------------------------------------------------ */
  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-copy]");
    if (!trigger) return;
    var value = trigger.getAttribute("data-copy");
    if (value === "") {
      var target = trigger.getAttribute("data-copy-target");
      value = target && $(target) ? $(target).textContent.trim() : trigger.textContent.trim();
    }
    e.preventDefault();
    copyText(value).then(function (ok) {
      if (!ok) {
        showToast({ title: "复制失败", message: "当前浏览器限制了剪贴板访问，请手动复制。", tone: "red" });
        return;
      }
      trigger.classList.add("is-copied");
      var label = trigger.querySelector(".js-copy-label");
      if (label) {
        var original = label.getAttribute("data-original-label") || label.textContent;
        label.setAttribute("data-original-label", original);
        label.textContent = "已复制";
      }
      window.setTimeout(function () {
        trigger.classList.remove("is-copied");
        if (label) label.textContent = label.getAttribute("data-original-label") || original;
      }, 1400);
      var preview = value.length > 42 ? value.slice(0, 42) + "…" : value;
      showToast({ title: "已复制到剪贴板", message: preview, tone: trigger.closest(".swatch") ? (trigger.getAttribute("data-tone") || "brand") : "green", duration: 2400 });
    });
  });

  /* ------------------------------------------------------------------------
     动效：胶囊标签页 / 分页滑动指示块
     ------------------------------------------------------------------------ */
  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  function placeIndicator(container, thumb, active) {
    if (!container || !thumb || !active) return false;
    var x, y, width, height;
    if (active.offsetParent === container) {
      x = active.offsetLeft;
      y = active.offsetTop;
      width = active.offsetWidth;
      height = active.offsetHeight;
    } else {
      var cr = container.getBoundingClientRect();
      var ar = active.getBoundingClientRect();
      x = ar.left - cr.left - container.clientLeft + container.scrollLeft;
      y = ar.top - cr.top - container.clientTop + container.scrollTop;
      width = ar.width;
      height = ar.height;
    }
    thumb.style.width = width + "px";
    thumb.style.height = height + "px";
    thumb.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    return true;
  }

  function updatePillThumb(tabs) {
    if (!tabs) return;
    var thumb = $(".tabs__thumb", tabs);
    var active = $('[data-tab].is-active, [data-tab][aria-selected="true"]', tabs);
    if (!thumb || !active) return;
    placeIndicator(tabs, thumb, active);
    tabs.classList.add("is-ready");
  }

  function updateAllPillThumbs() {
    $$(".tabs--pill").forEach(updatePillThumb);
  }

  $$(".tabs--pill").forEach(function (tabs) {
    if ($(".tabs__thumb", tabs)) return;
    var thumb = document.createElement("span");
    thumb.className = "tabs__thumb";
    thumb.setAttribute("aria-hidden", "true");
    tabs.insertBefore(thumb, tabs.firstChild);
  });

  function updateTabLine(tabs) {
    if (!tabs) return;
    var line = $(".tabs__line", tabs);
    var active = $('.tab.is-active, .tab[aria-selected="true"]', tabs);
    if (!line || !active || !tabs.offsetWidth) return;
    var x = active.offsetLeft;
    var width = active.offsetWidth;
    line.style.width = width + "px";
    line.style.transform = "translate3d(" + x + "px,0,0)";
    tabs.classList.add("is-line-ready");
  }

  function updateAllTabLines() {
    $$(".tabs:not(.tabs--pill)").forEach(function (tabs) {
      if (!tabs.hasAttribute("data-tabs")) return;
      updateTabLine(tabs);
    });
  }

  $$(".tabs:not(.tabs--pill)[data-tabs]").forEach(function (tabs) {
    if ($(".tabs__line", tabs)) return;
    var line = document.createElement("span");
    line.className = "tabs__line";
    line.setAttribute("aria-hidden", "true");
    tabs.appendChild(line);
  });

  function updateSegmentedThumb(wrap) {
    if (!wrap) return;
    var thumb = $(".segmented__thumb", wrap);
    if (!thumb) {
      thumb = document.createElement("span");
      thumb.className = "segmented__thumb";
      thumb.setAttribute("aria-hidden", "true");
      wrap.insertBefore(thumb, wrap.firstChild);
    }
    var active = $('.segmented__btn.is-active, .segmented__btn[aria-pressed="true"]', wrap);
    if (!thumb || !active || !wrap.offsetWidth) return;
    placeIndicator(wrap, thumb, active);
    wrap.classList.add("is-enhanced");
  }

  function updateAllSegmentedThumbs() {
    $$(".segmented").forEach(updateSegmentedThumb);
  }

  $$(".segmented").forEach(function (wrap) {
    if ($(".segmented__thumb", wrap)) return;
    var thumb = document.createElement("span");
    thumb.className = "segmented__thumb";
    thumb.setAttribute("aria-hidden", "true");
    wrap.insertBefore(thumb, wrap.firstChild);
  });

  function updatePaginationThumb(pg) {
    if (!pg) return;
    var thumb = $(".pagination__thumb", pg);
    var active = $('[data-page].is-active, [data-page][aria-current="page"]', pg);
    if (!thumb) return;
    if (!active) {
      thumb.style.opacity = "0";
      return;
    }
    placeIndicator(pg, thumb, active);
    pg.classList.add("is-enhanced");
  }

  function enhancePagination(pg) {
    if (!pg || pg.classList.contains("is-enhanced")) {
      if (pg) updatePaginationThumb(pg);
      return;
    }
    if (!$("[data-page].is-active, [data-page][aria-current='page']", pg)) return;
    if (!$(".pagination__thumb", pg)) {
      var thumb = document.createElement("span");
      thumb.className = "pagination__thumb";
      thumb.setAttribute("aria-hidden", "true");
      pg.insertBefore(thumb, pg.firstChild);
    }
    updatePaginationThumb(pg);
  }

  function updateAllPaginationThumbs() {
    $$(".pagination").forEach(function (pg) {
      if ($("[data-page].is-active, [data-page][aria-current='page']", pg)) enhancePagination(pg);
    });
  }

  function refreshIndicators() {
    updateAllPillThumbs();
    updateAllTabLines();
    updateAllSegmentedThumbs();
    updateAllPaginationThumbs();
  }

  window.addEventListener("resize", refreshIndicators);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { refreshIndicators(); });
  }

  document.addEventListener("luma:tab", function (e) {
    var tabsEl = e.target && e.target.closest ? e.target.closest("[data-tabs]") : null;
    var group = tabsEl ? tabsEl.getAttribute("data-tabs") : null;
    window.requestAnimationFrame(refreshIndicators);
    if (group) {
      $$(".tab-panel").forEach(function (panel) {
        if (panel.hidden) return;
        $$(".pagination", panel).forEach(function (pg) {
          window.requestAnimationFrame(function () { enhancePagination(pg); });
        });
        $$(".tabs--pill", panel).forEach(function (pill) {
          window.requestAnimationFrame(function () { updatePillThumb(pill); });
        });
      });
    }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    if (e.target.closest(".segmented__btn") || e.target.closest(".tab") || e.target.closest("[data-dropdown-trigger]") || e.target.closest("[data-user-menu]")) {
      window.requestAnimationFrame(refreshIndicators);
      window.setTimeout(refreshIndicators, 260);
    }
  });

  /* ------------------------------------------------------------------------
     标签页 Tabs
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var tab = e.target.closest("[data-tab]");
    if (!tab) return;
    var tabs = tab.closest("[data-tabs]");
    if (!tabs) return;
    var group = tabs.getAttribute("data-tabs");

    $$("[data-tab]", tabs).forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.setAttribute("tabindex", on ? "0" : "-1");
    });

    $$("[data-tab-panel]").forEach(function (panel) {
      if (panel.getAttribute("data-tab-group") !== group) return;
      var on = panel.getAttribute("data-tab-panel") === tab.getAttribute("data-tab");
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
    });

    tabs.dispatchEvent(new CustomEvent("luma:tab", { bubbles: true, detail: { value: tab.getAttribute("data-tab") } }));
  });

  document.addEventListener("keydown", function (e) {
    var tab = e.target.closest ? e.target.closest("[data-tab]") : null;
    if (!tab) return;
    var key = e.key;
    if (key !== "ArrowLeft" && key !== "ArrowRight" && key !== "Home" && key !== "End") return;
    var tabs = tab.closest("[data-tabs]");
    var items = $$("[data-tab]", tabs);
    var idx = items.indexOf(tab);
    var next = idx;
    if (key === "ArrowLeft") next = (idx - 1 + items.length) % items.length;
    if (key === "ArrowRight") next = (idx + 1) % items.length;
    if (key === "Home") next = 0;
    if (key === "End") next = items.length - 1;
    e.preventDefault();
    items[next].focus();
    items[next].click();
  });

  /* ------------------------------------------------------------------------
     分段控制 Segmented
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-segmented] [data-value]");
    if (!btn) return;
    var wrap = btn.closest("[data-segmented]");
    $$("[data-value]", wrap).forEach(function (b) {
      var on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var group = wrap.getAttribute("data-segmented");
    updateSegmentedThumb(wrap);
    var output = $('[data-segment-output="' + group + '"]');
    if (output) output.textContent = btn.getAttribute("data-output") || btn.textContent.trim();
    wrap.dispatchEvent(new CustomEvent("luma:segment", { bubbles: true, detail: { value: btn.getAttribute("data-value") } }));
  });

  /* ------------------------------------------------------------------------
     下拉菜单 / 选择器 / 气泡
     ------------------------------------------------------------------------ */
  function closeDropdown(dd) {
    if (!dd) return;
    dd.classList.remove("is-open");
    $$("[data-dropdown-trigger], [data-range-open], [data-time-open]", dd).forEach(function (trigger) {
      trigger.setAttribute("aria-expanded", "false");
    });
    var pop = dropdownPopup(dd);
    if (pop) pop.style.marginLeft = "";
  }

  function dropdownPopup(dd) {
    for (var i = 0; i < dd.children.length; i++) {
      var child = dd.children[i];
      if (child.classList.contains("menu") || child.classList.contains("popover")) return child;
    }
    return null;
  }

  function adjustDropdownPosition(dd) {
    var pop = dropdownPopup(dd);
    if (!pop || !dd.classList.contains("is-open")) return;
    pop.style.marginLeft = "";
    var popWidth = pop.offsetWidth;
    if (!popWidth) return;
    var ddRect = dd.getBoundingClientRect();
    var left = dd.classList.contains("dropdown--end") ? ddRect.right - popWidth : ddRect.left;
    var margin = 12;
    var minLeft = margin;
    var viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    var maxLeft = viewportWidth - margin - popWidth;
    var target = Math.min(Math.max(left, minLeft), Math.max(minLeft, maxLeft));
    var shift = target - left;
    if (Math.abs(shift) > 0.5) pop.style.marginLeft = Math.round(shift) + "px";
  }

  function closeAllDropdowns(except) {
    $$(".dropdown.is-open").forEach(function (dd) {
      if (dd !== except) closeDropdown(dd);
    });
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-dropdown-trigger]");
    if (trigger) {
      var dd = trigger.closest(".dropdown");
      var willOpen = !dd.classList.contains("is-open");
      closeAllDropdowns(dd);
      closeDropdown(dd);
      if (willOpen) {
        dd.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        adjustDropdownPosition(dd);
      }
      e.preventDefault();
      return;
    }

    var option = e.target.closest("[data-select] .menu__item");
    if (option) {
      var sel = option.closest("[data-select]");
      var label = $(".select-label", sel);
      if (label) label.textContent = option.getAttribute("data-label") || option.textContent.trim();
      var selTrigger = $("[data-dropdown-trigger]", sel);
      if (selTrigger) selTrigger.classList.remove("is-placeholder");
      $$(".menu__item", sel).forEach(function (item) {
        item.classList.toggle("is-selected", item === option);
        var wasSelected = item === option;
        if (wasSelected) item.setAttribute("aria-selected", "true"); else item.removeAttribute("aria-selected");
      });
      sel.dispatchEvent(new CustomEvent("luma:select", { bubbles: true, detail: { value: option.getAttribute("data-value") || option.getAttribute("data-label") || "" } }));
      closeDropdown(sel);
      e.preventDefault();
      return;
    }

    var closer = e.target.closest("[data-close-dropdown]");
    if (closer) {
      closeDropdown(closer.closest(".dropdown"));
    }

    var menuItem = e.target.closest(".dropdown.is-open .menu__item");
    if (menuItem) {
      closeDropdown(menuItem.closest(".dropdown"));
      return;
    }

    $$(".dropdown.is-open").forEach(function (openDd) {
      if (!openDd.contains(e.target)) closeDropdown(openDd);
    });
  });

  window.addEventListener("resize", function () {
    $$(".dropdown.is-open").forEach(adjustDropdownPosition);
  });

  /* ------------------------------------------------------------------------
     日历选择
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var cal = e.target.closest("[data-calendar]");
    if (!cal) return;
    var day = e.target.closest(".calendar__day");
    if (!day || day.classList.contains("is-muted")) return;
    e.preventDefault();
    $$(".calendar__day", cal).forEach(function (d) {
      d.classList.toggle("is-selected", d === day);
      d.setAttribute("aria-pressed", d === day ? "true" : "false");
    });
    var dd = cal.closest(".dropdown");
    if (dd) {
      var label = $("[data-date-label]", dd);
      if (label) label.textContent = day.getAttribute("data-label") || day.textContent.trim();
      var trigger = $("[data-dropdown-trigger]", dd);
      if (trigger) trigger.classList.remove("is-placeholder");
      var value = day.getAttribute("data-date") || day.textContent.trim();
      dd.dispatchEvent(new CustomEvent("luma:date", { bubbles: true, detail: { value: value } }));
      closeDropdown(dd);
    }
  });

  /* ------------------------------------------------------------------------
     日期范围 / 时间选择
     ------------------------------------------------------------------------ */
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function isoDate(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function parseISODate(s) {
    var parts = String(s || "").split("-").map(Number);
    return new Date(parts[0] || 2025, (parts[1] || 1) - 1, parts[2] || 1);
  }
  function formatYearMonth(d) { return d.getFullYear() + " 年 " + (d.getMonth() + 1) + " 月"; }

  function setupDateRange(root) {
    if (!root || root.__rangeReady) return;
    root.__rangeReady = true;
    var startLabel = $('[data-range-label="start"]', root);
    var endLabel = $('[data-range-label="end"]', root);
    var grid = $("[data-range-grid]", root);
    var monthLabel = $("[data-range-month]", root);
    var state = {
      start: root.getAttribute("data-start") || "2025-05-06",
      end: root.getAttribute("data-end") || "2025-06-15",
      view: null
    };
    var viewBase = parseISODate(state.start);
    state.view = new Date(viewBase.getFullYear(), viewBase.getMonth(), 1);

    function syncAria() {
      var open = root.classList.contains("is-open");
      $$("[data-range-open]", root).forEach(function (btn) {
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    function updateLabels() {
      if (startLabel) {
        startLabel.textContent = state.start || "开始日期";
        var sTrig = startLabel.closest(".select-trigger");
        if (sTrig) sTrig.classList.toggle("is-placeholder", !state.start);
      }
      if (endLabel) {
        endLabel.textContent = state.end || "结束日期";
        var eTrig = endLabel.closest(".select-trigger");
        if (eTrig) eTrig.classList.toggle("is-placeholder", !state.end);
      }
      root.setAttribute("data-start", state.start || "");
      root.setAttribute("data-end", state.end || "");
      var activePreset = "";
      if (state.start === "2025-05-18" && state.end === "2025-05-24") activePreset = "7";
      if (state.start === "2025-05-01" && state.end === "2025-05-31") activePreset = "month";
      if (state.start === "2025-04-01" && state.end === "2025-04-30") activePreset = "prev";
      $$("[data-range-preset]", root).forEach(function (chip) {
        var on = chip.getAttribute("data-range-preset") === activePreset;
        chip.classList.toggle("is-active", on);
        chip.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
    function render() {
      if (!grid) return;
      var y = state.view.getFullYear();
      var m = state.view.getMonth();
      if (monthLabel) monthLabel.textContent = formatYearMonth(state.view);
      var html = "";
      ["一", "二", "三", "四", "五", "六", "日"].forEach(function (dow) {
        html += '<span class="calendar__dow">' + dow + "</span>";
      });
      var firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
      var daysInMonth = new Date(y, m + 1, 0).getDate();
      var prevDays = new Date(y, m, 0).getDate();
      var i;
      for (i = 0; i < firstDow; i++) {
        html += '<button class="calendar__day is-muted" type="button" disabled>' + (prevDays - firstDow + i + 1) + "</button>";
      }
      for (i = 1; i <= daysInMonth; i++) {
        var iso = isoDate(new Date(y, m, i));
        var cls = "calendar__day";
        if (state.start === iso) cls += " is-selected is-range-start";
        if (state.end === iso) cls += " is-selected is-range-end";
        if (state.start && state.end && iso > state.start && iso < state.end) cls += " is-in-range";
        var pressed = state.start === iso || state.end === iso;
        html += '<button class="' + cls + '" type="button" data-range-day="' + iso + '" data-label="' + (m + 1) + " 月 " + i + ' 日" aria-pressed="' + pressed + '">' + i + "</button>";
      }
      var total = firstDow + daysInMonth;
      var rest = (7 - (total % 7)) % 7;
      for (i = 1; i <= rest; i++) {
        html += '<button class="calendar__day is-muted" type="button" disabled>' + i + "</button>";
      }
      grid.innerHTML = html;
    }
    function close() { closeDropdown(root); syncAria(); }

    root.addEventListener("click", function (e) {
      var openBtn = e.target.closest("[data-range-open]");
      if (openBtn) {
        e.preventDefault();
        e.stopPropagation();
        var willOpen = !root.classList.contains("is-open");
        closeAllDropdowns(root);
        closeDropdown(root);
        if (willOpen) {
          root.classList.add("is-open");
          adjustDropdownPosition(root);
        }
        syncAria();
        return;
      }
      var nav = e.target.closest("[data-range-nav]");
      if (nav) {
        e.preventDefault();
        e.stopPropagation();
        var delta = nav.getAttribute("data-range-nav") === "next" ? 1 : -1;
        state.view = new Date(state.view.getFullYear(), state.view.getMonth() + delta, 1);
        render();
        return;
      }
      var preset = e.target.closest("[data-range-preset]");
      if (preset) {
        e.preventDefault();
        e.stopPropagation();
        var kind = preset.getAttribute("data-range-preset");
        var ranges = {
          "7": ["2025-05-18", "2025-05-24"],
          "month": ["2025-05-01", "2025-05-31"],
          "prev": ["2025-04-01", "2025-04-30"]
        };
        var picked = ranges[kind] || ranges["7"];
        state.start = picked[0];
        state.end = picked[1];
        var vp = parseISODate(state.start);
        state.view = new Date(vp.getFullYear(), vp.getMonth(), 1);
        updateLabels();
        render();
        root.dispatchEvent(new CustomEvent("luma:range", { bubbles: true, detail: { start: state.start, end: state.end } }));
        close();
        return;
      }
      var clear = e.target.closest("[data-range-clear]");
      if (clear) {
        e.preventDefault();
        e.stopPropagation();
        state.start = "";
        state.end = "";
        updateLabels();
        render();
        return;
      }
      var day = e.target.closest("[data-range-day]");
      if (day) {
        e.preventDefault();
        e.stopPropagation();
        var iso = day.getAttribute("data-range-day");
        if (!state.start || (state.start && state.end)) {
          state.start = iso;
          state.end = "";
        } else if (iso < state.start) {
          state.end = state.start;
          state.start = iso;
        } else {
          state.end = iso;
        }
        updateLabels();
        render();
        if (state.start && state.end) {
          root.dispatchEvent(new CustomEvent("luma:range", { bubbles: true, detail: { start: state.start, end: state.end } }));
          window.setTimeout(close, 160);
        }
      }
    });

    updateLabels();
    render();
    syncAria();
  }
  $$("[data-date-range]").forEach(setupDateRange);

  function parseHM(value) {
    var parts = String(value || "").split(":").map(Number);
    return (parts[0] || 0) * 60 + (parts[1] || 0);
  }
  function formatHM(minutes) {
    return pad2(Math.floor(minutes / 60)) + ":" + pad2(minutes % 60);
  }
  function updateTimeRanges() {
    $$("[data-time-range]").forEach(function (range) {
      var startEl = $('[data-time-label="start"]', range);
      var endEl = $('[data-time-label="end"]', range);
      var out = $("[data-time-duration]", range);
      if (!startEl || !endEl || !out) return;
      var s = startEl.textContent.trim();
      var e = endEl.textContent.trim();
      var diff = parseHM(e) - parseHM(s);
      if (!/^\d{2}:\d{2}$/.test(s) || !/^\d{2}:\d{2}$/.test(e)) {
        out.textContent = "请选择开始与结束时间";
        out.classList.remove("is-done");
        out.classList.add("is-error");
        return;
      }
      if (diff <= 0) {
        out.textContent = "结束时间需晚于开始时间";
        out.classList.remove("is-done");
        out.classList.add("is-error");
        return;
      }
      var h = Math.floor(diff / 60);
      var m = diff % 60;
      var text = "时长 ";
      if (h) text += h + " 小时 ";
      if (m) text += m + " 分钟";
      if (!h && !m) text += "0 分钟";
      out.textContent = text.trim();
      out.classList.remove("is-error");
      out.classList.add("is-done");
    });
  }
  function initTimePickers() {
    $$("[data-time-picker]").forEach(function (picker) {
      if (picker.__timeReady) return;
      picker.__timeReady = true;
      var menu = $(".time-menu", picker);
      var trigger = $("[data-time-open]", picker);
      var label = $("[data-time-label]", picker);
      if (menu && !$(".menu__item", menu)) {
        var cfg = (picker.getAttribute("data-time-options") || "08:00|20:00|30").split("|");
        var from = parseHM(cfg[0] || "08:00");
        var to = parseHM(cfg[1] || "20:00");
        var step = parseInt(cfg[2] || "30", 10) || 30;
        var current = label ? label.textContent.trim() : "";
        var html = "";
        for (var m = from; m <= to; m += step) {
          var value = formatHM(m);
          var on = value === current;
          html += '<button class="menu__item' + (on ? " is-selected" : "") + '" type="button" role="option" data-time-value="' + value + '" aria-selected="' + on + '">' + value + '<svg class="icon menu__check" aria-hidden="true"><use href="#i-check"></use></svg></button>';
        }
        menu.innerHTML = html;
      }
      if (trigger) {
        trigger.addEventListener("click", function (e) {
          e.preventDefault();
          var willOpen = !picker.classList.contains("is-open");
          closeAllDropdowns(picker);
          closeDropdown(picker);
          if (willOpen) {
            picker.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
            adjustDropdownPosition(picker);
          }
        });
      }
      picker.addEventListener("click", function (e) {
        var option = e.target.closest("[data-time-value]");
        if (!option) return;
        e.preventDefault();
        var value = option.getAttribute("data-time-value");
        if (label) label.textContent = value;
        $$(".menu__item", picker).forEach(function (item) {
          var on = item === option;
          item.classList.toggle("is-selected", on);
          item.setAttribute("aria-selected", on ? "true" : "false");
        });
        closeDropdown(picker);
        picker.dispatchEvent(new CustomEvent("luma:time", { bubbles: true, detail: { value: value } }));
      });
    });
    updateTimeRanges();
  }
  initTimePickers();

  document.addEventListener("luma:time", function (e) {
    if (e.target && e.target.closest && e.target.closest("[data-time-range]")) updateTimeRanges();
  });

  /* ------------------------------------------------------------------------
     密码可见性 / 步进器 / 滑块 / 字数统计
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var pwBtn = e.target.closest("[data-password-toggle]");
    if (pwBtn) {
      var wrap = pwBtn.closest(".input-wrap");
      var input = wrap ? $("input", wrap) : null;
      if (!input) return;
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      var use = $("use", pwBtn);
      if (use) use.setAttribute("href", show ? "#i-eye-off" : "#i-eye");
      pwBtn.setAttribute("aria-label", show ? "隐藏密码" : "显示密码");
      e.preventDefault();
    }

    var stepBtn = e.target.closest("[data-step]");
    if (stepBtn) {
      var stepper = stepBtn.closest(".stepper");
      var out = $(".stepper__value", stepper);
      var min = parseInt(stepper.getAttribute("data-min"), 10);
      var max = parseInt(stepper.getAttribute("data-max"), 10);
      if (isNaN(min)) min = 0;
      if (isNaN(max)) max = 999;
      var next = (parseInt(out.textContent, 10) || 0) + parseInt(stepBtn.getAttribute("data-step"), 10);
      next = Math.max(min, Math.min(max, next));
      out.textContent = String(next);
      syncStepper(stepper);
      e.preventDefault();
    }
  });

  function syncStepper(stepper) {
    var out = $(".stepper__value", stepper);
    var min = parseInt(stepper.getAttribute("data-min"), 10);
    var max = parseInt(stepper.getAttribute("data-max"), 10);
    if (isNaN(min)) min = 0;
    if (isNaN(max)) max = 999;
    var val = parseInt(out.textContent, 10) || 0;
    $$("[data-step]", stepper).forEach(function (b) {
      var step = parseInt(b.getAttribute("data-step"), 10);
      b.disabled = (step < 0 && val <= min) || (step > 0 && val >= max);
      b.style.opacity = b.disabled ? ".35" : "";
    });
  }

  function syncRange(range, animate) {
    var min = parseFloat(range.min);
    var max = parseFloat(range.max);
    if (isNaN(min)) min = 0;
    if (isNaN(max)) max = 100;
    var val = parseFloat(range.value);
    var pct = max === min ? 0 : ((val - min) / (max - min)) * 100;
    range.style.setProperty("--val", pct + "%");
    var out = range.getAttribute("data-output") ? $(range.getAttribute("data-output")) : null;
    if (!out) {
      var wrapEl = range.closest(".range-wrap");
      out = wrapEl ? $("[data-range-output]", wrapEl) : null;
    }
    if (out) {
      out.textContent = val + (range.getAttribute("data-suffix") || "%");
      if (animate && !prefersReducedMotion) {
        out.classList.remove("is-bump");
        void out.offsetWidth;
        out.classList.add("is-bump");
      }
    }
    range.setAttribute("aria-valuetext", String(val));
  }

  $$("[data-range]").forEach(function (range) {
    syncRange(range);
    range.addEventListener("input", function () { syncRange(range, true); });
  });

  function syncCounter(ta) {
    if (!ta.id) return;
    var target = $('[data-counter-for="' + ta.id + '"]');
    if (target) target.textContent = ta.value.length + " / " + (ta.maxLength > 0 ? ta.maxLength : 200);
  }

  $$("[data-counter]").forEach(function (ta) {
    syncCounter(ta);
    ta.addEventListener("input", function () { syncCounter(ta); });
  });

  $$(".stepper").forEach(function (s) { syncStepper(s); });

  /* ------------------------------------------------------------------------
     文件上传
     ------------------------------------------------------------------------ */
  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(bytes < 10240 ? 1 : 0) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function addUploadFiles(upload, files) {
    var scope = upload.closest("[data-upload-wrap]") || upload.parentElement;
    var list = scope ? $("[data-upload-list]", scope) : null;
    if (!list) return;
    Array.prototype.slice.call(files).forEach(function (file) {
      var chip = document.createElement("span");
      chip.className = "file-chip";
      var icon = document.createElement("span");
      icon.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg>';
      chip.appendChild(icon.firstChild);
      var name = document.createElement("b");
      name.textContent = file.name;
      name.style.fontWeight = "600";
      name.style.maxWidth = "150px";
      name.style.overflow = "hidden";
      name.style.textOverflow = "ellipsis";
      name.style.whiteSpace = "nowrap";
      chip.appendChild(name);
      var size = document.createElement("small");
      size.textContent = formatBytes(file.size);
      chip.appendChild(size);
      var remove = document.createElement("button");
      remove.type = "button";
      remove.setAttribute("aria-label", "移除 " + file.name);
      remove.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg>';
      remove.addEventListener("click", function () { chip.remove(); });
      chip.appendChild(remove);
      list.appendChild(chip);
    });
  }

  $$("[data-upload]").forEach(function (upload) {
    var input = $('input[type="file"]', upload);
    if (input) {
      input.addEventListener("change", function () {
        if (input.files && input.files.length) addUploadFiles(upload, input.files);
        input.value = "";
      });
    }
    ["dragenter", "dragover"].forEach(function (evt) {
      upload.addEventListener(evt, function (e) {
        e.preventDefault();
        upload.classList.add("is-dragover");
      });
    });
    ["dragleave", "dragend", "drop"].forEach(function (evt) {
      upload.addEventListener(evt, function (e) {
        e.preventDefault();
        upload.classList.remove("is-dragover");
      });
    });
    upload.addEventListener("drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) addUploadFiles(upload, e.dataTransfer.files);
    });
  });

  /* 头像 / 封面图片上传 */
  $$("[data-avatar-upload]").forEach(function (wrap) {
    if (wrap.__avatarReady) return;
    wrap.__avatarReady = true;
    var input = $('input[type="file"]', wrap);
    var preview = $("[data-avatar-preview]", wrap);
    var meta = $("[data-avatar-name]", wrap);
    if (!input) return;
    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (!file) return;
      if (meta) meta.textContent = file.name + " · " + formatBytes(file.size);
      wrap.classList.add("has-file");
      function applyPreview(src) {
        if (!preview) return;
        preview.style.backgroundImage = "url(" + src + ")";
        preview.classList.add("has-image");
      }
      if (window.URL && window.URL.createObjectURL) applyPreview(window.URL.createObjectURL(file));
      else if (window.FileReader) {
        var reader = new FileReader();
        reader.onload = function () { applyPreview(reader.result); };
        reader.readAsDataURL(file);
      }
      input.value = "";
    });
    var remove = $("[data-avatar-remove]", wrap);
    if (remove) {
      remove.addEventListener("click", function () {
        wrap.classList.remove("has-file");
        if (preview) {
          preview.style.backgroundImage = "";
          preview.classList.remove("has-image");
        }
        if (meta) meta.textContent = meta.getAttribute("data-default-text") || "支持 JPG / PNG，建议 1:1，≤ 2 MB";
      });
    }
  });

  /* 上传队列（模拟进度） */
  function addProgressFiles(input, files) {
    var scope = input.closest("[data-progress-wrap]") || input.parentElement;
    var list = scope ? $("[data-progress-list]", scope) : null;
    if (!list) return;
    Array.prototype.slice.call(files).forEach(function (file) {
      var row = document.createElement("div");
      row.className = "upload-row";
      var icon = document.createElement("span");
      icon.className = "upload-row__icon";
      icon.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-file"></use></svg>';
      var body = document.createElement("div");
      body.className = "upload-row__body";
      var top = document.createElement("div");
      top.className = "upload-row__top";
      var name = document.createElement("b");
      name.textContent = file.name;
      var size = document.createElement("small");
      size.textContent = formatBytes(file.size);
      top.appendChild(name);
      top.appendChild(size);
      var progress = document.createElement("div");
      progress.className = "progress";
      progress.setAttribute("data-tone", "brand");
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-valuenow", "0");
      progress.setAttribute("aria-valuemin", "0");
      progress.setAttribute("aria-valuemax", "100");
      var bar = document.createElement("span");
      bar.className = "progress__bar";
      bar.style.width = "0%";
      progress.appendChild(bar);
      body.appendChild(top);
      body.appendChild(progress);
      var state = document.createElement("span");
      state.className = "upload-row__state";
      state.textContent = "上传中";
      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "icon-btn upload-row__remove";
      remove.setAttribute("data-upload-row-remove", "");
      remove.setAttribute("aria-label", "移除 " + file.name);
      remove.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg>';
      row.appendChild(icon);
      row.appendChild(body);
      row.appendChild(state);
      row.appendChild(remove);
      list.appendChild(row);

      function finish() {
        bar.style.width = "100%";
        progress.setAttribute("aria-valuenow", "100");
        state.textContent = "已完成";
        state.classList.add("is-done");
        row.classList.add("is-done");
      }
      if (prefersReducedMotion) {
        finish();
        return;
      }
      var pct = 0;
      function tick() {
        if (!row.isConnected || row.classList.contains("is-done")) return;
        pct = Math.min(100, pct + 9 + Math.random() * 13);
        bar.style.width = pct + "%";
        progress.setAttribute("aria-valuenow", String(Math.round(pct)));
        if (pct >= 100) {
          finish();
          return;
        }
        window.setTimeout(tick, 190);
      }
      window.setTimeout(tick, 220);
    });
  }
  $$("[data-progress-upload]").forEach(function (input) {
    input.addEventListener("change", function () {
      if (input.files && input.files.length) addProgressFiles(input, input.files);
      input.value = "";
    });
  });
  document.addEventListener("click", function (e) {
    var rowRemove = e.target.closest ? e.target.closest("[data-upload-row-remove]") : null;
    if (!rowRemove) return;
    var row = rowRemove.closest(".upload-row");
    if (row) row.remove();
  });

  /* ------------------------------------------------------------------------
    可关闭提示条 & 可移除筛选标签
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var dismiss = e.target.closest("[data-dismiss]");
    if (dismiss) {
      var alert = dismiss.closest(".alert");
      if (alert) {
        alert.classList.add("is-hiding");
        window.setTimeout(function () { alert.remove(); }, 220);
      }
    }
    var chipX = e.target.closest("[data-chip-remove]");
    if (chipX) {
      var chip = chipX.closest(".chip");
      if (chip) chip.remove();
    }
    var fileChipRemove = e.target.closest ? e.target.closest(".file-chip button") : null;
    if (fileChipRemove) {
      var fileChip = fileChipRemove.closest(".file-chip");
      if (fileChip) fileChip.remove();
    }
  });

  /* ------------------------------------------------------------------------
     Dialog 弹窗 / 抽屉
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-dialog-open]");
    if (opener) {
      var id = opener.getAttribute("data-dialog-open");
      var dialog = document.getElementById(id);
      if (dialog && typeof dialog.showModal === "function" && !dialog.open) {
        dialog.showModal();
        e.preventDefault();
      }
      return;
    }
    var closer = e.target.closest("[data-dialog-close]");
    if (closer) {
      var dlg = closer.closest("dialog");
      if (dlg) dlg.close();
    }
  });

  $$("dialog.modal, dialog.drawer").forEach(function (dialog) {
    dialog.addEventListener("click", function (e) {
      if (e.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dialog.close();
    });
  });

  document.addEventListener("submit", function (e) {
    var form = e.target.closest("[data-demo-form]");
    if (!form) return;
    e.preventDefault();
    var title = form.getAttribute("data-toast-title");
    if (title || form.hasAttribute("data-toast-message")) {
      showToast({
        title: title || "已提交",
        message: form.getAttribute("data-toast-message") || "",
        tone: form.getAttribute("data-toast-tone") || "green"
      });
    }
    if (form.hasAttribute("data-close-on-submit")) {
      var dlg = form.closest("dialog");
      if (dlg) dlg.close();
    }
  });

  /* ------------------------------------------------------------------------
     布局全屏预览
     ------------------------------------------------------------------------ */
  var fullscreenBrowser = null;

  function setFullscreen(browser, on) {
    if (!browser) return;
    var btn = $("[data-expand]", browser);
    browser.classList.toggle("is-fullscreen", on);
    document.body.classList.toggle("preview-open", on);
    if (btn) {
      btn.setAttribute("aria-expanded", on ? "true" : "false");
      btn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' + (on ? "minimize" : "maximize") + '"></use></svg><span>' + (on ? "退出全屏" : "全屏预览") + "</span>";
    }
    var viewport = $(".browser__viewport", browser);
    if (on) {
      fullscreenBrowser = browser;
      if (viewport) viewport.scrollTop = 0;
      window.setTimeout(function () { btn && btn.focus(); }, 30);
    } else {
      if (fullscreenBrowser === browser) fullscreenBrowser = null;
      if (viewport) viewport.scrollTop = 0;
    }
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-expand]");
    if (!btn) return;
    var browser = btn.closest(".layout-item");
    browser = browser ? $(".browser", browser) : null;
    if (!browser) return;
    setFullscreen(browser, !browser.classList.contains("is-fullscreen"));
  });

  /* ------------------------------------------------------------------------
     表格：全选 / 筛选 / 搜索
     ------------------------------------------------------------------------ */
  function rowChecksOf(table) {
    return $$("[data-row-check]", table);
  }

  function syncChecks(table) {
    if (!table) return;
    var head = $("[data-check-all]", table);
    var rows = rowChecksOf(table);
    var checked = rows.filter(function (r) { return r.checked; }).length;
    if (head) {
      head.checked = checked > 0 && checked === rows.length;
      head.indeterminate = checked > 0 && checked < rows.length;
    }
    var scope = table.closest("[data-table-root]") || table.closest(".demo__stage") || table.parentElement;
    var counter = scope ? $("[data-selected-count]", scope) : null;
    if (counter) counter.textContent = String(checked);
  }

  $$("[data-check-all]").forEach(function (head) {
    head.addEventListener("change", function () {
      var table = head.closest("table");
      rowChecksOf(table).forEach(function (r) { r.checked = head.checked; });
      syncChecks(table);
    });
  });

  $$("[data-row-check]").forEach(function (rowCheck) {
    rowCheck.addEventListener("change", function () {
      syncChecks(rowCheck.closest("table"));
    });
  });

  function applyTableFilter(root) {
    if (!root) return;
    var table = $("[data-filter-table]", root);
    if (!table) return;
    var activeChip = $("[data-filter].is-active", root);
    var status = activeChip ? activeChip.getAttribute("data-filter") : "all";
    var searchInput = $("[data-table-search]", root);
    var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var rows = $$("tbody tr[data-status]", table);
    var visible = 0;
    rows.forEach(function (row) {
      var haystack = (row.getAttribute("data-search") || row.textContent || "").toLowerCase();
      var okStatus = status === "all" || row.getAttribute("data-status") === status;
      var okQuery = !query || haystack.indexOf(query) !== -1;
      row.hidden = !(okStatus && okQuery);
      if (!row.hidden) visible += 1;
    });
    var emptyRow = $("[data-empty-row]", root);
    if (emptyRow) emptyRow.hidden = visible !== 0;
    var count = $("[data-visible-count]", root);
    if (count) count.textContent = String(visible);
    var emptyQuery = $("[data-empty-query]", root);
    if (emptyQuery) emptyQuery.textContent = query;
    syncChecks(table);
  }

  $$("[data-table-root]").forEach(function (root) {
    if (!$("[data-filter-table]", root)) return;
    $$("[data-filter]", root).forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$("[data-filter]", root).forEach(function (c) {
          var on = c === chip;
          c.classList.toggle("is-active", on);
          c.setAttribute("aria-pressed", on ? "true" : "false");
        });
        applyTableFilter(root);
      });
    });
    var searchInput = $("[data-table-search]", root);
    if (searchInput) searchInput.addEventListener("input", function () { applyTableFilter(root); });
    applyTableFilter(root);
  });

  /* ------------------------------------------------------------------------
     定价切换：月付 / 年付
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-billing-option]");
    if (!btn) return;
    var wrap = btn.closest("[data-billing-toggle]");
    var scope = wrap ? (wrap.closest("[data-billing-scope]") || document) : document;
    var mode = btn.getAttribute("data-billing-option");
    $$("[data-billing-option]", wrap).forEach(function (b) {
      var on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("[data-monthly][data-yearly]", scope).forEach(function (price) {
      price.textContent = price.getAttribute("data-" + mode) || price.textContent;
    });
    var note = $("[data-billing-note]", scope);
    if (note) note.textContent = btn.getAttribute("data-billing-note-text") || note.textContent;
  });

  /* ------------------------------------------------------------------------
     分页
     ------------------------------------------------------------------------ */
  $$("[data-pagination]").forEach(function (pg) {
    var mode = pg.getAttribute("data-pagination");
    var prev = $("[data-page-prev]", pg);
    var next = $("[data-page-next]", pg);

    if (mode === "simple") {
      var current = parseInt(pg.getAttribute("data-current-page"), 10) || 1;
      var total = parseInt(pg.getAttribute("data-page-count"), 10) || 1;
      var label = $("[data-pagination-label]", pg);
      var render = function (animate) {
        if (label) {
          var nextLabel = "第 " + current + " / " + total + " 页";
          if (label.textContent !== nextLabel) {
            label.textContent = nextLabel;
            if (animate && !prefersReducedMotion) {
              label.classList.remove("is-change");
              void label.offsetWidth;
              label.classList.add("is-change");
            }
          }
        }
        if (prev) prev.disabled = current <= 1;
        if (next) next.disabled = current >= total;
      };
      if (prev) prev.addEventListener("click", function () { if (current > 1) { current -= 1; render(true); } });
      if (next) next.addEventListener("click", function () { if (current < total) { current += 1; render(true); } });
      render();
      return;
    }

    var pages = $$("[data-page]", pg);
    if (!pages.length) return;

    var setPage = function (n) {
      var target = pages.filter(function (b) { return parseInt(b.getAttribute("data-page"), 10) === n; })[0];
      if (!target) return;
      pages.forEach(function (b) {
        var on = b === target;
        b.classList.toggle("is-active", on);
        if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
      });
      updatePaginationThumb(pg);
      var maxPage = Math.max.apply(null, pages.map(function (b) { return parseInt(b.getAttribute("data-page"), 10); }));
      if (prev) prev.disabled = n <= 1;
      if (next) next.disabled = n >= maxPage;
    };

    pg.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute("data-page")) {
        setPage(parseInt(btn.getAttribute("data-page"), 10));
      } else if (btn.hasAttribute("data-page-prev") || btn.hasAttribute("data-page-next")) {
        var active = pages.filter(function (b) { return b.classList.contains("is-active"); })[0];
        if (!active) return;
        setPage(parseInt(active.getAttribute("data-page"), 10) + (btn.hasAttribute("data-page-next") ? 1 : -1));
      }
    });

    var initial = pages.filter(function (b) { return b.classList.contains("is-active"); })[0] || pages[0];
    setPage(parseInt(initial.getAttribute("data-page"), 10));
  });

  $$("[data-indeterminate]").forEach(function (el) { el.indeterminate = true; });

  document.addEventListener("click", function (e) {
    var box = e.target.closest ? e.target.closest(".check__box") : null;
    if (!box || box.closest("label")) return;
    var input = box.previousElementSibling;
    if (!input || !input.classList || !input.classList.contains("check__input") || input.disabled) return;
    input.click();
  });

  /* ------------------------------------------------------------------------
     主题系统：主色方案 + 明暗模式（与 tokens.css / theme-init.js 保持一致）
     ------------------------------------------------------------------------ */
  var DEFAULT_PRIMARY = "teal";

  var PRIMARY_SCHEMES = [
    {
      key: "teal",
      name: "松石青",
      note: "清透 · 数据感",
      hex: "#0F7B84",
      shades: ["#ECF9FA", "#D3F3F5", "#A9E8EC", "#72D5DC", "#3AB8C2", "#16929D", "#0F7B84", "#0C626A", "#0C4E55", "#0B3E44"]
    },
    {
      key: "terracotta",
      name: "赤陶橘",
      note: "温暖 · 有质感",
      hex: "#B45332",
      shades: ["#FCF4F0", "#F9E5DC", "#F2C9B9", "#E7A48A", "#D98161", "#C96743", "#B45332", "#934027", "#74331F", "#5A2819"]
    },
    {
      key: "ocean",
      name: "深海蓝",
      note: "沉稳 · 专业",
      hex: "#2F5F8F",
      shades: ["#EFF4FA", "#DCE8F4", "#BDD3E9", "#92B5D8", "#6795C1", "#4A7CAC", "#2F5F8F", "#274D75", "#203E5E", "#1A324B"]
    },
    {
      key: "moss",
      name: "苔原绿",
      note: "自然 · 沉静",
      hex: "#5C7A36",
      shades: ["#F6F8F0", "#EBF1DF", "#D7E2C1", "#B8CB97", "#95B06B", "#76954A", "#5C7A36", "#495F2C", "#3A4C25", "#2E3D1F"]
    },
    {
      key: "graphite",
      name: "石墨黑",
      note: "克制 · 高级",
      hex: "#42495C",
      shades: ["#F6F7F9", "#EAECF0", "#D5D8E0", "#B4B9C6", "#8D93A5", "#6A7185", "#42495C", "#343A4B", "#292E3D", "#1F2330"]
    },
    {
      key: "violet",
      name: "月光紫",
      note: "经典 · 柔幻",
      hex: "#6C5CE0",
      shades: ["#F5F3FE", "#ECE8FD", "#D9D2FB", "#BBAEF7", "#9988F3", "#7D6CF2", "#6C5CE0", "#5848CC", "#4738AB", "#372B85"]
    }
  ];

  function schemeByKey(key) {
    for (var i = 0; i < PRIMARY_SCHEMES.length; i++) {
      if (PRIMARY_SCHEMES[i].key === key) return PRIMARY_SCHEMES[i];
    }
    return null;
  }

  function currentPrimary() {
    var key = document.documentElement.getAttribute("data-primary");
    return schemeByKey(key) ? key : DEFAULT_PRIMARY;
  }

  function currentScheme() {
    return schemeByKey(currentPrimary()) || PRIMARY_SCHEMES[0];
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function currentThemePref() {
    var pref = document.documentElement.getAttribute("data-theme-pref");
    return pref === "light" || pref === "dark" || pref === "system" ? pref : "system";
  }

  function resolveTheme(pref) {
    if (pref === "light" || pref === "dark") return pref;
    try {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch (e) {
      return "light";
    }
  }

  function storeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }

  function ensureThemeAttributes() {
    var root = document.documentElement;
    if (!schemeByKey(root.getAttribute("data-primary"))) {
      var storedPrimary = null;
      try { storedPrimary = window.localStorage.getItem("luma-primary"); } catch (e) {}
      root.setAttribute("data-primary", schemeByKey(storedPrimary) ? storedPrimary : DEFAULT_PRIMARY);
    }
    if (!root.getAttribute("data-theme-pref")) {
      var storedTheme = null;
      try { storedTheme = window.localStorage.getItem("luma-theme"); } catch (e) {}
      var pref = storedTheme === "light" || storedTheme === "dark" || storedTheme === "system" ? storedTheme : "system";
      root.setAttribute("data-theme-pref", pref);
      root.setAttribute("data-theme", resolveTheme(pref));
    }
    if (root.getAttribute("data-theme") !== "dark") root.setAttribute("data-theme", "light");
    try {
      window.localStorage.setItem("luma-primary", currentPrimary());
      window.localStorage.setItem("luma-theme", currentThemePref());
    } catch (e) {}
  }

  function syncThemeLinks() {
    var pref = currentThemePref();
    var primary = currentPrimary();
    $$("a[href]").forEach(function (link) {
      var raw = link.getAttribute("href");
      if (!raw || raw.charAt(0) === "#" || /^(https?:|mailto:|tel:|javascript:)/i.test(raw)) return;
      var hashIndex = raw.indexOf("#");
      var hash = hashIndex >= 0 ? raw.slice(hashIndex) : "";
      var base = hashIndex >= 0 ? raw.slice(0, hashIndex) : raw;
      var queryIndex = base.indexOf("?");
      var path = queryIndex >= 0 ? base.slice(0, queryIndex) : base;
      if (!/\.html$/.test(path)) return;
      var params = new URLSearchParams(queryIndex >= 0 ? base.slice(queryIndex + 1) : "");
      params.set("theme", pref);
      params.set("primary", primary);
      link.setAttribute("href", path + "?" + params.toString() + hash);
    });
  }

  function syncThemeUrl() {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("theme", currentThemePref());
      url.searchParams.set("primary", currentPrimary());
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
    syncThemeLinks();
  }

  function buildAppearanceUI() {
    var right = $(".topbar__right");
    if (!right || $(".appearance-controls", right)) return;

    var optionMarkup = PRIMARY_SCHEMES.map(function (scheme) {
      return '<button class="primary-option" type="button" role="radio" aria-checked="false" data-primary-option="' + scheme.key + '" aria-label="主色方案：' + scheme.name + '">' +
        '<span class="primary-swatch" style="--sw:linear-gradient(135deg,' + scheme.shades[4] + ',' + scheme.shades[6] + ')" aria-hidden="true"></span>' +
        '<span class="primary-option__text"><b>' + scheme.name + '</b><small>' + scheme.note + '</small></span>' +
        '<svg class="icon primary-option__check" aria-hidden="true"><use href="#i-check"></use></svg>' +
      '</button>';
    }).join("");

    var controls = document.createElement("div");
    controls.className = "appearance-controls";
    controls.innerHTML =
      '<div class="dropdown dropdown--end appearance" data-dropdown>' +
        '<button class="appearance-trigger" type="button" data-dropdown-trigger aria-haspopup="dialog" aria-expanded="false" aria-label="外观设置：主色方案与显示模式">' +
          '<span class="appearance-dot" aria-hidden="true"></span>' +
          '<span class="appearance-label"><span class="appearance-caption">当前主色</span><b data-primary-name>松石青</b></span>' +
          '<svg class="icon" aria-hidden="true"><use href="#i-chevron-down"></use></svg>' +
        '</button>' +
        '<div class="menu appearance-menu" role="dialog" aria-label="外观设置">' +
          '<div class="appearance-section">' +
            '<div class="appearance-head"><span>主色方案</span><span>点击即时切换</span></div>' +
            '<div class="primary-options" role="radiogroup" aria-label="主色方案">' + optionMarkup + '</div>' +
          '</div>' +
          '<div class="appearance-sep"></div>' +
          '<div class="appearance-section">' +
            '<div class="appearance-head"><span>显示模式</span><span>自动保存</span></div>' +
            '<div class="segmented segmented--sm segmented--fill theme-options" role="group" aria-label="显示模式">' +
              '<button class="segmented__btn" type="button" data-theme-option="light" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#i-sun"></use></svg>浅色</button>' +
              '<button class="segmented__btn" type="button" data-theme-option="dark" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#i-moon"></use></svg>深色</button>' +
              '<button class="segmented__btn" type="button" data-theme-option="system" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#i-monitor"></use></svg>系统</button>' +
            '</div>' +
          '</div>' +
          '<div class="appearance-foot">设置会保存在本地，并在页面跳转时自动保留。</div>' +
        '</div>' +
      '</div>' +
      '<button class="icon-btn icon-btn--surface appearance-quick" type="button" data-theme-toggle aria-label="切换到深色模式"><svg class="icon" aria-hidden="true"><use href="#i-moon"></use></svg></button>';
    right.insertBefore(controls, right.firstChild);
  }

  function parseColor(value) {
    var m = String(value).match(/rgba?\(([^)]+)\)/);
    if (!m) return { r: 0, g: 0, b: 0, a: 1 };
    var parts = m[1].split(",").map(function (part) { return parseFloat(part); });
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  }

  function blendColor(fg, bg) {
    var a = Math.max(0, Math.min(1, fg.a));
    return {
      r: fg.r * a + bg.r * (1 - a),
      g: fg.g * a + bg.g * (1 - a),
      b: fg.b * a + bg.b * (1 - a),
      a: 1
    };
  }

  function relativeLuminance(color) {
    var channels = [color.r, color.g, color.b].map(function (v) {
      var c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function contrastRatio(a, b) {
    var l1 = relativeLuminance(a);
    var l2 = relativeLuminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function updateBrandContrast() {
    var target = $("[data-brand-contrast]");
    if (!target) return;
    var probe = document.createElement("span");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:absolute;width:1px;height:1px;visibility:hidden;pointer-events:none;";
    document.body.appendChild(probe);

    probe.style.color = "var(--brand-deep)";
    var deep = parseColor(getComputedStyle(probe).color);
    probe.style.color = "";
    probe.style.backgroundColor = "var(--surface)";
    var base = parseColor(getComputedStyle(probe).backgroundColor);
    probe.style.backgroundColor = "var(--brand-soft)";
    var soft = parseColor(getComputedStyle(probe).backgroundColor);
    document.body.removeChild(probe);

    var background = blendColor(soft, base);
    target.textContent = contrastRatio(deep, background).toFixed(2) + ":1";
  }

  function updateAppearanceUI() {
    var scheme = currentScheme();
    var pref = currentThemePref();
    var effective = currentTheme();

    $$("[data-primary-name]").forEach(function (el) { el.textContent = scheme.name; });
    $$("[data-primary-option]").forEach(function (btn) {
      var on = btn.getAttribute("data-primary-option") === scheme.key;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
    $$("[data-theme-option]").forEach(function (btn) {
      var on = btn.getAttribute("data-theme-option") === pref;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("[data-user-theme]").forEach(function (btn) {
      var on = btn.getAttribute("data-user-theme") === pref;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("[data-user-primary]").forEach(function (btn) {
      var on = btn.getAttribute("data-user-primary") === scheme.key;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
    $$("[data-theme-toggle]").forEach(function (btn) {
      var nextLabel = effective === "dark" ? "切换到浅色模式" : "切换到深色模式";
      btn.setAttribute("aria-label", nextLabel);
      btn.setAttribute("data-tip", nextLabel);
      var use = btn.querySelector("use");
      if (use) use.setAttribute("href", effective === "dark" ? "#i-sun" : "#i-moon");
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", effective === "dark" ? "#0D0F1B" : "#F5F5FC");
    updateBrandContrast();
  }

  function updatePrimaryCards() {
    var scheme = currentScheme();
    $$("[data-primary-card]").forEach(function (card) {
      card.setAttribute("data-copy", scheme.hex);
      card.setAttribute("aria-label", "复制" + scheme.name + "色值 " + scheme.hex);
      var name = $("[data-primary-card-name]", card);
      if (name) name.textContent = scheme.name + " · 主色";
      var hex = $("[data-primary-card-hex]", card);
      if (hex) hex.textContent = scheme.hex;
    });
  }

  function applyPrimary(key) {
    var scheme = schemeByKey(key);
    if (!scheme) return;
    document.documentElement.setAttribute("data-primary", scheme.key);
    storeSet("luma-primary", scheme.key);
    updateAppearanceUI();
    updatePrimaryCards();
    renderPalettes();
    syncThemeUrl();
  }

  function applyTheme(pref) {
    if (pref !== "light" && pref !== "dark" && pref !== "system") pref = "system";
    var effective = resolveTheme(pref);
    document.documentElement.setAttribute("data-theme", effective);
    document.documentElement.setAttribute("data-theme-pref", pref);
    storeSet("luma-theme", pref);
    updateAppearanceUI();
    syncThemeUrl();
  }

  function closeUserMenus(except) {
    $$(".user-menu-wrap.is-open").forEach(function (wrap) {
      if (wrap === except) return;
      wrap.classList.remove("is-open");
      var trigger = $("[data-user-menu]", wrap);
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    });
  }

  function userMenuMarkup(id) {
    return '' +
      '<div class="user-menu__profile">' +
        '<span class="avatar avatar--round avatar--solid" data-tone="brand">林</span>' +
        '<div>' +
          '<b>林夏</b>' +
          '<span>工作区管理员</span>' +
          '<small>linxia@luma.app</small>' +
        '</div>' +
      '</div>' +
      '<div class="user-menu__section">' +
        '<div class="user-menu__label">显示模式</div>' +
        '<div class="segmented segmented--sm segmented--fill user-menu__theme" role="group" aria-label="显示模式">' +
          '<button class="segmented__btn" type="button" data-user-theme="light" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#i-sun"></use></svg>浅色</button>' +
          '<button class="segmented__btn" type="button" data-user-theme="dark" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#i-moon"></use></svg>深色</button>' +
          '<button class="segmented__btn" type="button" data-user-theme="system" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#i-monitor"></use></svg>系统</button>' +
        '</div>' +
      '</div>' +
      '<div class="user-menu__section">' +
        '<div class="user-menu__label">主色方案</div>' +
        '<div class="user-menu__colors" role="radiogroup" aria-label="主色方案">' +
          PRIMARY_SCHEMES.map(function (scheme) {
            return '<button class="user-color-option" type="button" role="radio" aria-checked="false" data-user-primary="' + scheme.key + '" aria-label="主色方案：' + scheme.name + '" title="' + scheme.name + '">' +
              '<span style="--sw:linear-gradient(135deg,' + scheme.shades[4] + ',' + scheme.shades[6] + ')" aria-hidden="true"></span>' +
            '</button>';
          }).join("") +
        '</div>' +
      '</div>' +
      '<button class="menu__item" type="button" data-user-action="profile" data-toast-title="个人资料" data-toast-message="演示环境：打开个人资料面板，查看姓名、头像与联系方式。" data-toast-tone="brand">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-user"></use></svg>个人资料' +
      '</button>' +
      '<button class="menu__item" type="button" data-user-action="settings" data-toast-title="偏好设置" data-toast-message="演示环境：打开设置页，可调整外观、通知与工作节奏。" data-toast-tone="brand">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-settings"></use></svg>偏好设置<span class="menu__meta">设置</span>' +
      '</button>' +
      '<button class="menu__item" type="button" data-user-action="security" data-toast-title="账号与安全" data-toast-message="演示环境：管理登录设备、二次验证与密码。" data-toast-tone="blue">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-shield"></use></svg>账号与安全' +
      '</button>' +
      '<button class="menu__item" type="button" data-user-action="help" data-toast-title="帮助中心" data-toast-message="演示环境：打开使用指南与常见问题。" data-toast-tone="neutral">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-help-circle"></use></svg>帮助中心' +
      '</button>' +
      '<div class="menu__sep"></div>' +
      '<button class="menu__item menu__item--danger" type="button" data-user-action="logout" data-toast-title="已退出演示账号" data-toast-message="演示环境：这里会结束当前会话并返回登录页。" data-toast-tone="red">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-log-out"></use></svg>退出登录' +
      '</button>';
  }

  function initUserMenus() {
    var triggers = $$("[data-user-menu]");
    triggers.forEach(function (trigger, index) {
      var wrap = trigger.closest ? trigger.closest(".user-menu-wrap") : null;
      if (!wrap) {
        wrap = document.createElement("div");
        wrap.className = "user-menu-wrap " + ((trigger.closest(".app-side, .settings-side")) ? "user-menu-wrap--up" : "user-menu-wrap--end");
        trigger.parentNode.insertBefore(wrap, trigger);
        wrap.appendChild(trigger);
      }
      if ($(".user-menu", wrap)) return;
      var menu = document.createElement("div");
      menu.className = "user-menu";
      menu.id = "user-menu-" + index;
      menu.setAttribute("role", "dialog");
      menu.setAttribute("aria-label", "用户菜单");
      menu.innerHTML = userMenuMarkup(menu.id);
      wrap.appendChild(menu);
      trigger.setAttribute("aria-controls", menu.id);
    });
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest ? e.target.closest("[data-user-menu]") : null;
    if (trigger) {
      e.preventDefault();
      var wrap = trigger.closest(".user-menu-wrap");
      var willOpen = wrap && !wrap.classList.contains("is-open");
      closeUserMenus();
      if (wrap && willOpen) {
        wrap.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
      return;
    }
    var userTheme = e.target.closest ? e.target.closest("[data-user-theme]") : null;
    if (userTheme) {
      applyTheme(userTheme.getAttribute("data-user-theme"));
      return;
    }
    var userPrimary = e.target.closest ? e.target.closest("[data-user-primary]") : null;
    if (userPrimary) {
      applyPrimary(userPrimary.getAttribute("data-user-primary"));
      return;
    }
    var action = e.target.closest ? e.target.closest("[data-user-action]") : null;
    if (action) {
      var owner = action.closest(".user-menu-wrap");
      var ownerTrigger = owner ? $("[data-user-menu]", owner) : null;
      closeUserMenus();
      if (ownerTrigger) ownerTrigger.focus();
      return;
    }
    if (!e.target.closest || !e.target.closest(".user-menu-wrap")) {
      closeUserMenus();
    }
  });

  document.addEventListener("click", function (e) {
    var primaryOption = e.target.closest("[data-primary-option]");
    if (primaryOption) {
      applyPrimary(primaryOption.getAttribute("data-primary-option"));
      return;
    }
    var themeOption = e.target.closest("[data-theme-option]");
    if (themeOption) {
      applyTheme(themeOption.getAttribute("data-theme-option"));
      return;
    }
    var themeToggle = e.target.closest("[data-theme-toggle]");
    if (themeToggle) {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    }
  });

  try {
    var themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemThemeChange = function () {
      if (currentThemePref() !== "system") return;
      document.documentElement.setAttribute("data-theme", resolveTheme("system"));
      updateAppearanceUI();
      syncThemeUrl();
    };
    if (themeMedia.addEventListener) themeMedia.addEventListener("change", onSystemThemeChange);
    else if (themeMedia.addListener) themeMedia.addListener(onSystemThemeChange);
  } catch (e) {}

  ensureThemeAttributes();
  buildAppearanceUI();
  initUserMenus();

  /* ------------------------------------------------------------------------
     设计基础页：调色板渲染
     ------------------------------------------------------------------------ */
  var FAMILIES = [
    {
      tone: "brand",
      name: "主色",
      role: "主操作、选中态、品牌识别",
      token: "--primary-* / --brand",
      shades: []
    },
    {
      tone: "blue",
      name: "蓝 · 信息",
      role: "数据、链接、信息提示",
      token: "--blue / --indigo-*",
      shades: ["#F1F3FE", "#E4E9FD", "#CCD5FA", "#A8B6F6", "#8294EF", "#6880F2", "#5568DF", "#3F4FC4", "#33409F", "#28327B"]
    },
    {
      tone: "green",
      name: "青 · 成功",
      role: "完成、健康、正向增长",
      token: "--green / --mint-*",
      shades: ["#EEF8F4", "#DAF0E8", "#B5E1D3", "#80CDB5", "#4EB795", "#2EA985", "#1F8A68", "#166B51", "#124F3D", "#0D392D"]
    },
    {
      tone: "gold",
      name: "金 · 高亮",
      role: "提醒、重点指标、鎏金强调",
      token: "--gold / --amber-*",
      shades: ["#FDF7EC", "#FAECD5", "#F4D8AA", "#ECBD78", "#E2A044", "#D28D32", "#C47A27", "#9C5B16", "#764411", "#55310D"]
    },
    {
      tone: "red",
      name: "玫 · 危险",
      role: "错误、退款、破坏性操作",
      token: "--red / --rose-*",
      shades: ["#FDF1F4", "#FBE0E6", "#F6C2CD", "#F09AAD", "#EC6E88", "#E25A77", "#D4536E", "#AB3654", "#842A42", "#601F31"]
    },
    {
      tone: "pink",
      name: "粉 · 特殊",
      role: "创意、活动、辅助强调",
      token: "--pink / --blush-*",
      shades: ["#FCF2F8", "#F8E2F0", "#F2C6E1", "#EA9FCB", "#E07DB4", "#D36CA4", "#C65F9A", "#9D4279", "#7A3460", "#572547"]
    }
  ];

  var NEUTRALS = {
    tone: "neutral",
    name: "中性色 · 墨与纸",
    role: "文本、描边、画布与分隔",
    token: "--ink-* / --line-*",
    steps: ["900", "800", "700", "600", "500", "400", "300", "200", "100", "50"],
    shades: ["#1D1D33", "#2B2B45", "#3F3F5A", "#5F5F78", "#74748D", "#9393AA", "#B4B4C8", "#D4D4E3", "#E6E6F2", "#F0F0F8"]
  };

  function isDarkColor(hex) {
    var c = hex.replace("#", "");
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    var rgb = [0, 2, 4].map(function (i) { return parseInt(c.substr(i, 2), 16) / 255; });
    var lin = rgb.map(function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    var lum = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    return lum < 0.38;
  }

  function renderSwatches(shades, steps, tone) {
    return shades.map(function (hex, i) {
      var step = steps ? steps[i] : String((i + 1) * 100 - 50 + (i >= 5 ? 50 : 0));
      if (!steps) {
        step = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"][i];
      }
      var cls = isDarkColor(hex) ? "is-dark" : "is-light";
      return '<button type="button" class="swatch" data-copy="' + hex + '" data-tone="' + tone + '" aria-label="复制色值 ' + hex + '">' +
        '<span class="swatch__chip ' + cls + '" style="--sw:' + hex + '"><span class="swatch__step">' + step + '</span></span>' +
        '<span class="swatch__hex">' + hex + '</span>' +
        '</button>';
    }).join("");
  }

  function renderPalettes() {
    var root = $("[data-palette-root]");
    if (!root) return;
    var scheme = currentScheme();
    var html = FAMILIES.map(function (family) {
      if (family.tone === "brand") {
        family = {
          tone: "brand",
          name: scheme.name + " · 主色",
          role: family.role,
          token: "--primary-* / --brand",
          shades: scheme.shades
        };
      }
      return '<div class="palette-row" data-tone="' + family.tone + '">' +
        '<div class="palette-info">' +
          '<b><i></i>' + family.name + '</b>' +
          '<span>' + family.role + '</span>' +
          '<code>' + family.token + '</code>' +
        '</div>' +
        '<div class="swatches">' + renderSwatches(family.shades, null, family.tone) + '</div>' +
      '</div>';
    }).join("");
    html += '<div class="palette-row" data-tone="neutral">' +
      '<div class="palette-info">' +
        '<b><i></i>' + NEUTRALS.name + '</b>' +
        '<span>' + NEUTRALS.role + '</span>' +
        '<code>' + NEUTRALS.token + '</code>' +
      '</div>' +
      '<div class="swatches">' + renderSwatches(NEUTRALS.shades, NEUTRALS.steps, "neutral") + '</div>' +
    '</div>';
    root.innerHTML = html;
  }

  /* ------------------------------------------------------------------------
     设计基础页：图标画廊渲染
     ------------------------------------------------------------------------ */
  function renderIconGallery() {
    var root = $("[data-icon-gallery]");
    if (!root || !window.LumaIcons) return;
    root.innerHTML = window.LumaIcons.names.map(function (name) {
      return '<button type="button" class="icon-cell" data-copy="' + name + '" title="点击复制图标名：' + name + '" aria-label="复制图标名 ' + name + '">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>' +
        '<span>' + name + '</span>' +
      '</button>';
    }).join("");
  }

  updateAppearanceUI();
  updatePrimaryCards();
  renderPalettes();
  renderIconGallery();
  syncThemeUrl();

  /* ------------------------------------------------------------------------
     动效演示重播
     ------------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-motion-play]");
    if (!btn) return;
    var panel = btn.closest(".f-panel") || btn.parentElement;
    var demo = panel ? $("[data-motion-demo]", panel) : null;
    if (!demo) return;
    demo.classList.remove("is-playing");
    void demo.offsetWidth;
    demo.classList.add("is-playing");
    window.setTimeout(function () { demo.classList.remove("is-playing"); }, 900);
  });

  /* ------------------------------------------------------------------------
     目录滚动高亮
     ------------------------------------------------------------------------ */
  $$("[data-spy]").forEach(function (nav) {
    var links = $$('a[href^="#"]', nav);
    var pairs = [];
    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) pairs.push({ link: link, sec: sec });
    });
    if (!pairs.length) return;

    var current = null;
    var update = function () {
      var line = 168;
      var chosen = pairs[0];
      pairs.forEach(function (pair) {
        if (pair.sec.getBoundingClientRect().top <= line) chosen = pair;
      });
      if (chosen === current) return;
      current = chosen;
      pairs.forEach(function (pair) {
        pair.link.classList.toggle("is-active", pair === chosen);
        if (pair === chosen) pair.link.setAttribute("aria-current", "true"); else pair.link.removeAttribute("aria-current");
      });
      if (nav.scrollWidth > nav.clientWidth + 4) {
        var navRect = nav.getBoundingClientRect();
        var linkRect = chosen.link.getBoundingClientRect();
        var targetLeft = nav.scrollLeft + (linkRect.left - navRect.left) - (nav.clientWidth - linkRect.width) / 2;
        if (nav.scrollTo) nav.scrollTo({ left: targetLeft, behavior: "smooth" });
        else nav.scrollLeft = targetLeft;
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  /* ------------------------------------------------------------------------
     全局键盘：Escape 关闭浮层与全屏
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if ($(".user-menu-wrap.is-open")) {
      var openUser = $(".user-menu-wrap.is-open");
      closeUserMenus();
      var userTrigger = openUser ? $("[data-user-menu]", openUser) : null;
      if (userTrigger) userTrigger.focus();
      return;
    }
    if (fullscreenBrowser) {
      setFullscreen(fullscreenBrowser, false);
      return;
    }
    if ($(".dropdown.is-open")) {
      var open = $(".dropdown.is-open");
      closeAllDropdowns();
      var trig = open ? $("[data-dropdown-trigger]", open) : null;
      if (trig) trig.focus();
    }
  });

  /* ------------------------------------------------------------------------
     页脚年份
     ------------------------------------------------------------------------ */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ------------------------------------------------------------------------
     初始状态同步
     ------------------------------------------------------------------------ */
  $$("table").forEach(function (table) {
    if ($("[data-row-check]", table)) syncChecks(table);
  });

  /* ------------------------------------------------------------------------
     KPI 数字进入视口计数动画
     ------------------------------------------------------------------------ */
  var COUNTUP_SELECTOR = [
    ".kpi__value",
    ".kpi-ext__value",
    ".ring__value",
    ".mini-metric b",
    ".hero-mini-stats b",
    ".donut__center b",
    ".hcard__value",
    ".stat-mini b",
    ".stat-mini__value",
    "[data-countup]"
  ].join(", ");

  function formatCountUp(value, decimals, grouping) {
    var fixed = value.toFixed(decimals);
    var parts = fixed.split(".");
    if (grouping) parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }

  function setupCountUp(el) {
    if (el.__countUp) return;
    var textNode = null;
    for (var node = el.firstChild; node; node = node.nextSibling) {
      if (node.nodeType === 3 && /\d/.test(node.nodeValue)) {
        textNode = node;
        break;
      }
    }
    if (!textNode) return;
    var raw = textNode.nodeValue;
    var match = raw.match(/^(\s*[^\d-]*)(-?[\d,]+(?:\.\d+)?)([\s\S]*)$/);
    if (!match) return;
    var numeric = parseFloat(match[2].replace(/,/g, ""));
    if (!isFinite(numeric)) return;
    var decimals = (match[2].split(".")[1] || "").length;
    el.setAttribute("data-countup", "");
    el.setAttribute("data-final", raw.trim());
    if (!el.getAttribute("aria-label")) {
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    }
    el.__countUp = {
      textNode: textNode,
      prefix: match[1],
      suffix: match[3],
      numeric: numeric,
      decimals: decimals,
      grouping: match[2].indexOf(",") !== -1,
      finalText: raw,
      started: false,
      done: false
    };
  }

  var KPI_COUNT_DURATION = 820;
  var KPI_EASE = "cubic-bezier(.33, 1, .68, 1)";

  function animateSpark(svg, duration) {
    var line = $(".kpi-ext__spark-line", svg);
    var area = $(".kpi-ext__spark-area", svg);
    var dot = $(".kpi-ext__spark-dot", svg);
    if (!line) return;
    var length = 360;
    try { length = line.getTotalLength() || 360; } catch (e) {}
    line.style.transition = "none";
    line.style.strokeDasharray = length + "px";
    line.style.strokeDashoffset = length + "px";
    if (area) {
      area.style.transition = "none";
      area.style.opacity = "0";
      area.style.transform = "scaleY(.18)";
    }
    if (dot) {
      dot.style.transition = "none";
      dot.style.transform = "scale(0)";
    }
    void svg.getBoundingClientRect();
    line.style.transition = "stroke-dashoffset " + duration + "ms " + KPI_EASE;
    line.style.strokeDashoffset = "0px";
    if (area) {
      area.style.transition = "opacity " + duration + "ms " + KPI_EASE + ", transform " + duration + "ms " + KPI_EASE;
      area.style.opacity = "1";
      area.style.transform = "scaleY(1)";
    }
    if (dot) {
      dot.style.transition = "transform 340ms cubic-bezier(.22, 1.4, .36, 1) " + Math.max(0, duration - 300) + "ms";
      dot.style.transform = "scale(1)";
    }
    window.setTimeout(function () {
      line.style.transition = "";
      line.style.strokeDasharray = "";
      line.style.strokeDashoffset = "";
      if (area) {
        area.style.transition = "";
        area.style.opacity = "";
        area.style.transform = "";
      }
      if (dot) {
        dot.style.transition = "";
        dot.style.transform = "";
      }
    }, duration + 520);
  }

  function animateRing(ring, duration) {
    var bar = $(".ring__bar", ring);
    if (!bar) return;
    var circumference = parseFloat(bar.getAttribute("stroke-dasharray"));
    if (!isFinite(circumference) || circumference <= 0) circumference = 276.5;
    var target = parseFloat(bar.getAttribute("stroke-dashoffset"));
    if (!isFinite(target)) target = 0;
    bar.style.transition = "none";
    bar.style.strokeDashoffset = circumference + "px";
    void ring.getBoundingClientRect();
    bar.style.transition = "stroke-dashoffset " + duration + "ms " + KPI_EASE;
    bar.style.strokeDashoffset = target + "px";
    window.setTimeout(function () {
      bar.style.transition = "";
    }, duration + 90);
  }

  function animateBars(chart, duration) {
    var bars = $$("i", chart);
    bars.forEach(function (bar, i) {
      bar.style.setProperty("--d", Math.round(i * 12) + "ms");
    });
    chart.classList.remove("is-charting");
    void chart.offsetWidth;
    chart.classList.add("is-charting");
    window.setTimeout(function () {
      chart.classList.remove("is-charting");
    }, duration + 260);
  }

  function syncKpiCharts(el, duration) {
    if (!el || prefersReducedMotion) return;
    var scope = el.closest ? (el.closest(".kpi-ext") || el.closest(".ring")) : null;
    if (!scope) return;
    var now = Date.now();
    if (scope.__chartSyncedAt && now - scope.__chartSyncedAt < 90) return;
    scope.__chartSyncedAt = now;
    if (scope.classList.contains("kpi-ext")) {
      var spark = $(".kpi-ext__spark", scope);
      if (spark) animateSpark(spark, duration);
      var ring = $(".ring", scope);
      if (ring) animateRing(ring, duration);
      var bars = $(".bar-chart", scope);
      if (bars) animateBars(bars, duration);
    } else if (scope.classList.contains("ring")) {
      animateRing(scope, duration);
    }
  }

  function runCountUp(el) {
    var meta = el.__countUp;
    if (!meta || meta.started) return;
    meta.started = true;
    if (prefersReducedMotion) {
      meta.textNode.nodeValue = meta.finalText;
      meta.done = true;
      return;
    }
    var duration = KPI_COUNT_DURATION;
    syncKpiCharts(el, duration);
    var startTime = null;
    function tick(now) {
      if (startTime === null) startTime = now;
      var progress = Math.min(1, (now - startTime) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      if (progress < 1) {
        meta.textNode.nodeValue = meta.prefix + formatCountUp(meta.numeric * eased, meta.decimals, meta.grouping) + meta.suffix;
        window.requestAnimationFrame(tick);
      } else {
        meta.textNode.nodeValue = meta.finalText;
        meta.done = true;
      }
    }
    window.requestAnimationFrame(tick);
  }

  function initCountUps() {
    var nodes = $$(COUNTUP_SELECTOR);
    nodes.forEach(setupCountUp);
    var targets = nodes.filter(function (el) { return !!el.__countUp; });
    if (!targets.length) return;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(runCountUp);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        runCountUp(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    targets.forEach(function (el) { observer.observe(el); });
  }

  if (window.LumaUI) {
    window.LumaUI.applyPrimary = applyPrimary;
    window.LumaUI.applyTheme = applyTheme;
    window.LumaUI.primarySchemes = PRIMARY_SCHEMES;
    window.LumaUI.initCountUps = initCountUps;
    window.LumaUI.animateKpiCharts = function (scope) {
      if (!scope) return;
      scope.__chartSyncedAt = 0;
      syncKpiCharts(scope, KPI_COUNT_DURATION);
    };
    window.LumaUI.refreshIndicators = refreshIndicators;
  }

  window.requestAnimationFrame(refreshIndicators);

  /* ------------------------------------------------------------------------
     页面加载动画：最短展示后退出，并将入场动画交给 KPI 计数
     ------------------------------------------------------------------------ */
  (function initPageLoader() {
    var root = document.documentElement;
    var loader = $("[data-page-loader]");
    if (!loader) {
      root.classList.remove("is-loading");
      root.classList.add("is-loaded");
      initCountUps();
      return;
    }
    var start = window.performance && window.performance.now ? window.performance.now() : Date.now();
    var minShow = prefersReducedMotion ? 80 : 380;
    var finished = false;
    function complete() {
      if (finished) return;
      finished = true;
      var now = window.performance && window.performance.now ? window.performance.now() : Date.now();
      var wait = Math.max(0, minShow - (now - start));
      window.setTimeout(function () {
        root.classList.remove("is-loading");
        root.classList.add("is-loaded");
        initCountUps();
        refreshIndicators();
        window.setTimeout(function () {
          if (loader.parentNode) loader.parentNode.removeChild(loader);
        }, prefersReducedMotion ? 40 : 360);
      }, wait);
    }
    if (document.readyState === "complete") complete();
    else window.addEventListener("load", complete, { once: true });
    window.setTimeout(complete, 2200);
  })();
})();
