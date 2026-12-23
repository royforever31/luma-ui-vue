import { nextTick, onBeforeUnmount, onMounted, type Ref } from "vue";
import { showToast } from "@/composables/toast";

const $all = <T extends Element = HTMLElement>(scope: ParentNode, selector: string): T[] => Array.from(scope.querySelectorAll<T>(selector));
const $one = <T extends Element = HTMLElement>(scope: ParentNode, selector: string): T | null => scope.querySelector<T>(selector);

export function useLayoutEnhancements(rootRef: Ref<HTMLElement | null>) {
  let observer: ResizeObserver | null = null;
  let cleanups: Array<() => void> = [];

  function measureTabs(tabs: HTMLElement) {
    const line = $one<HTMLElement>(tabs, ".tabs__line");
    const active = $one<HTMLElement>(tabs, '.tab.is-active, .tab[aria-selected="true"]');
    if (!line || !active || !tabs.offsetWidth) return;
    line.style.width = `${active.offsetWidth}px`;
    line.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
    tabs.classList.add("is-line-ready");
  }

  function measureSegmented(wrap: HTMLElement) {
    const thumb = $one<HTMLElement>(wrap, ".segmented__thumb");
    const active = $one<HTMLElement>(wrap, '.segmented__btn.is-active, .segmented__btn[aria-pressed="true"]');
    if (!thumb || !active || !wrap.offsetWidth) return;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.height = `${active.offsetHeight}px`;
    thumb.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
    wrap.classList.add("is-enhanced");
  }

  function measureAll() {
    const root = rootRef.value;
    if (!root) return;
    $all(root, ".tabs[data-tabs]").forEach(measureTabs);
    $all(root, ".segmented").forEach(measureSegmented);
  }

  function updateTable(root: HTMLElement) {
    const search = $one<HTMLInputElement>(root, "[data-table-search]");
    const query = (search?.value || "").trim().toLowerCase();
    const activeChip = $one<HTMLElement>(root, "[data-filter].is-active");
    const filter = activeChip?.dataset.filter || "all";
    const table = $one<HTMLElement>(root, "[data-filter-table]");
    if (!table) return;
    const rows = $all<HTMLTableRowElement>(table, "tbody tr:not(.table-empty)");
    let visible = 0;
    rows.forEach((row) => {
      const text = (row.dataset.search || row.textContent || "").toLowerCase();
      const status = row.dataset.status || "";
      const match = (filter === "all" || status === filter) && (!query || text.includes(query));
      row.hidden = !match;
      if (match) visible++;
      const check = $one<HTMLInputElement>(row, "[data-row-check]");
      if (!match && check) check.checked = false;
    });
    const emptyRow = $one<HTMLElement>(root, "[data-empty-row]");
    if (emptyRow) emptyRow.hidden = visible > 0;
    const visibleEl = $one<HTMLElement>(root, "[data-visible-count]");
    if (visibleEl) visibleEl.textContent = String(visible);
    syncTableSelection(root);
  }

  function syncTableSelection(root: HTMLElement) {
    const table = $one<HTMLElement>(root, "[data-filter-table]");
    if (!table) return;
    const rows = $all<HTMLTableRowElement>(table, "tbody tr:not(.table-empty)").filter((row) => !row.hidden);
    const checks = rows.map((row) => $one<HTMLInputElement>(row, "[data-row-check]")).filter(Boolean) as HTMLInputElement[];
    const selected = checks.filter((input) => input.checked).length;
    const all = $one<HTMLInputElement>(root, "[data-check-all]");
    if (all) {
      all.checked = checks.length > 0 && selected === checks.length;
      all.indeterminate = selected > 0 && selected < checks.length;
    }
    const count = $one<HTMLElement>(root, "[data-selected-count]");
    if (count) count.textContent = String(selected);
  }

  function sortLayoutTable(tableRoot: HTMLElement, th: HTMLElement) {
    const table = $one<HTMLElement>(tableRoot, "[data-filter-table]");
    const tbody = table?.querySelector<HTMLElement>("tbody");
    if (!table || !tbody) return;
    const key = th.dataset.sortKey || "";
    const headers = $all<HTMLElement>(table, "thead th");
    const index = headers.indexOf(th);
    if (!key || index < 0) return;
    const order = th.dataset.sortOrder === "asc" ? "desc" : "asc";
    headers.forEach((header) => {
      header.dataset.sortOrder = "";
      header.classList.remove("is-sorted");
      header.removeAttribute("aria-sort");
      const use = header.querySelector<SVGUseElement>(".luma-table__sort use");
      if (use) use.setAttribute("href", "#i-sort");
    });
    th.dataset.sortOrder = order;
    th.classList.add("is-sorted");
    th.setAttribute("aria-sort", order === "asc" ? "ascending" : "descending");
    const use = th.querySelector<SVGUseElement>(".luma-table__sort use");
    if (use) use.setAttribute("href", order === "asc" ? "#i-chevron-up" : "#i-chevron-down");
    const rows = $all<HTMLTableRowElement>(tbody, "tr:not(.table-empty)");
    const emptyRow = $one<HTMLElement>(tbody, "tr.table-empty");
    const isNumeric = ["cost", "roi", "amount"].includes(key);
    const valueOf = (row: HTMLTableRowElement) => {
      const cell = row.children[index] as HTMLElement | undefined;
      const text = (cell?.textContent || "").trim();
      if (isNumeric) {
        const parsed = parseFloat(text.replace(/[^0-9.-]/g, ""));
        return Number.isFinite(parsed) ? parsed : -Infinity;
      }
      return text;
    };
    const sorted = [...rows].sort((a, b) => {
      const av = valueOf(a);
      const bv = valueOf(b);
      if (isNumeric) return order === "asc" ? Number(av) - Number(bv) : Number(bv) - Number(av);
      return order === "asc" ? String(av).localeCompare(String(bv), "zh-CN") : String(bv).localeCompare(String(av), "zh-CN");
    });
    sorted.forEach((row) => tbody.insertBefore(row, emptyRow || null));
  }

  function closeFullscreen() {
    const root = rootRef.value;
    if (!root) return;
    $all(root, ".browser.is-fullscreen").forEach((browser) => {
      browser.classList.remove("is-fullscreen");
      browser.removeAttribute("role");
      browser.removeAttribute("aria-modal");
      browser.removeAttribute("aria-label");
      const expand = $one<HTMLElement>(browser, "[data-expand]");
      if (expand) {
        expand.setAttribute("aria-expanded", "false");
        const label = $one<HTMLElement>(expand, "span");
        if (label) label.textContent = "全屏预览";
        expand.focus({ preventScroll: true });
      }
    });
    document.body.classList.remove("preview-open");
  }

  function enhance() {
    const root = rootRef.value;
    if (!root) return;
    $all(root, ".tabs[data-tabs]").forEach((tabs) => {
      if (!$one(tabs, ".tabs__line")) {
        const line = document.createElement("span");
        line.className = "tabs__line";
        line.setAttribute("aria-hidden", "true");
        tabs.appendChild(line);
      }
    });
    $all(root, ".segmented").forEach((wrap) => {
      if (!$one(wrap, ".segmented__thumb")) {
        const thumb = document.createElement("span");
        thumb.className = "segmented__thumb";
        thumb.setAttribute("aria-hidden", "true");
        wrap.insertBefore(thumb, wrap.firstChild);
      }
    });
    measureAll();

    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => measureAll());
      observer.observe(root);
    }
    window.addEventListener("resize", measureAll);
    cleanups.push(() => window.removeEventListener("resize", measureAll));
    if (document.fonts?.ready) document.fonts.ready.then(() => measureAll());
    window.setTimeout(measureAll, 240);

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || !target.closest) return;

      const expand = target.closest<HTMLElement>("[data-expand]");
      if (expand) {
        const browser = expand.closest<HTMLElement>(".browser");
        if (!browser) return;
        const willOpen = !browser.classList.contains("is-fullscreen");
        closeFullscreen();
        if (willOpen) {
          browser.classList.add("is-fullscreen");
          browser.setAttribute("role", "dialog");
          browser.setAttribute("aria-modal", "true");
          browser.setAttribute("aria-label", "布局全屏预览");
          document.body.classList.add("preview-open");
          expand.setAttribute("aria-expanded", "true");
          const label = expand.querySelector<HTMLElement>("span");
          if (label) label.textContent = "退出全屏";
          browser.scrollIntoView({ block: "start" });
          browser.setAttribute("tabindex", "-1");
          browser.focus({ preventScroll: true });
        }
        return;
      }

      const tab = target.closest<HTMLElement>("[data-tab]");
      if (tab) {
        const tabs = tab.closest<HTMLElement>("[data-tabs]");
        if (!tabs) return;
        const group = tabs.dataset.tabs;
        $all<HTMLElement>(tabs, "[data-tab]").forEach((item) => {
          const on = item === tab;
          item.classList.toggle("is-active", on);
          item.setAttribute("aria-selected", on ? "true" : "false");
          item.setAttribute("tabindex", on ? "0" : "-1");
        });
        if (group) {
          $all<HTMLElement>(root, `[data-tab-group="${group}"]`).forEach((panel) => {
            const on = panel.dataset.tabPanel === tab.dataset.tab;
            panel.classList.toggle("is-active", on);
            panel.hidden = !on;
          });
        }
        measureTabs(tabs);
        return;
      }

      const billing = target.closest<HTMLElement>("[data-billing-option]");
      if (billing) {
        const scope = billing.closest<HTMLElement>("[data-billing-scope]") || root;
        const mode = billing.dataset.billingOption === "yearly" ? "yearly" : "monthly";
        $all<HTMLElement>(scope, "[data-billing-option]").forEach((btn) => {
          const on = btn === billing;
          btn.classList.toggle("is-active", on);
          btn.setAttribute("aria-pressed", on ? "true" : "false");
        });
        $all<HTMLElement>(scope, "[data-monthly], [data-yearly]").forEach((price) => {
          const next = price.dataset[mode];
          if (next) price.textContent = next;
        });
        const note = $one<HTMLElement>(scope, "[data-billing-note]");
        if (note && billing.dataset.billingNoteText) note.textContent = billing.dataset.billingNoteText;
        const seg = billing.closest<HTMLElement>(".segmented");
        if (seg) measureSegmented(seg);
        return;
      }

      const sortHeader = target.closest<HTMLElement>("th[data-sort-key]");
      if (sortHeader) {
        const tableRoot = sortHeader.closest<HTMLElement>("[data-table-root]");
        if (tableRoot) { sortLayoutTable(tableRoot, sortHeader); return; }
      }

      const filter = target.closest<HTMLElement>("[data-filter]");
      if (filter) {
        const tableRoot = filter.closest<HTMLElement>("[data-table-root]");
        if (!tableRoot) return;
        $all<HTMLElement>(tableRoot, "[data-filter]").forEach((chip) => {
          const on = chip === filter;
          chip.classList.toggle("is-active", on);
          chip.setAttribute("aria-pressed", on ? "true" : "false");
        });
        updateTable(tableRoot);
        return;
      }

      const checkBox = target.closest<HTMLElement>(".check__box");
      if (checkBox && !checkBox.closest("label")) {
        const input = checkBox.previousElementSibling;
        if (input instanceof HTMLInputElement && input.classList.contains("check__input") && !input.disabled) input.click();
        return;
      }

      const pwBtn = target.closest<HTMLElement>("[data-password-toggle]");
      if (pwBtn) {
        const wrap = pwBtn.closest<HTMLElement>(".input-wrap");
        const input = wrap ? wrap.querySelector<HTMLInputElement>("input") : null;
        if (!input) return;
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        pwBtn.setAttribute("aria-label", show ? "隐藏密码" : "显示密码");
        const use = pwBtn.querySelector("use");
        if (use) use.setAttribute("href", show ? "#i-eye-off" : "#i-eye");
        return;
      }

      const settingsLink = target.closest<HTMLElement>(".settings-link");
      if (settingsLink) {
        $all(root, ".settings-link").forEach((link) => {
          link.classList.toggle("is-active", link === settingsLink);
          if (link === settingsLink) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
        return;
      }

      const paginationBtn = target.closest<HTMLElement>("[data-pagination] [data-page-prev], [data-pagination] [data-page-next]");
      if (paginationBtn) {
        const pg = paginationBtn.closest<HTMLElement>('[data-pagination="simple"]');
        if (!pg) return;
        let current = parseInt(pg.dataset.currentPage || "1", 10) || 1;
        const total = parseInt(pg.dataset.pageCount || "1", 10) || 1;
        if (paginationBtn.hasAttribute("data-page-prev") && current > 1) current--;
        if (paginationBtn.hasAttribute("data-page-next") && current < total) current++;
        pg.dataset.currentPage = String(current);
        const label = $one<HTMLElement>(pg, "[data-pagination-label]");
        if (label) label.textContent = `第 ${current} / ${total} 页`;
        const prev = $one<HTMLButtonElement>(pg, "[data-page-prev]");
        const next = $one<HTMLButtonElement>(pg, "[data-page-next]");
        if (prev) prev.disabled = current <= 1;
        if (next) next.disabled = current >= total;
      }
    };

    const updateCounter = (el: HTMLElement) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
      const counter = root.querySelector<HTMLElement>(`[data-counter-for="${el.id}"]`);
      if (!counter) return;
      const max = el.maxLength > 0 ? ` / ${el.maxLength}` : "";
      counter.textContent = `${el.value.length}${max}`;
    };
    const onInput = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target && target.matches("[data-table-search]")) {
        const tableRoot = target.closest<HTMLElement>("[data-table-root]");
        if (tableRoot) updateTable(tableRoot);
      }
      if (target && target.matches("[data-counter]")) updateCounter(target);
    };
    const onChange = (event: Event) => {
      const target = event.target as HTMLInputElement | null;
      if (!target || !target.classList.contains("check__input")) return;
      const tableRoot = target.closest<HTMLElement>("[data-table-root]");
      if (!tableRoot) return;
      if (target.hasAttribute("data-check-all")) {
        const checked = target.checked;
        $all<HTMLTableRowElement>(tableRoot, "[data-filter-table] tbody tr:not(.table-empty)").forEach((row) => {
          if (row.hidden) return;
          const check = $one<HTMLInputElement>(row, "[data-row-check]");
          if (check) check.checked = checked;
        });
      }
      syncTableSelection(tableRoot);
    };
    const onSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement | null;
      if (!form || !form.matches("form[data-demo-form]")) return;
      event.preventDefault();
      showToast({
        title: form.dataset.toastTitle || "操作完成",
        message: form.dataset.toastMessage || "",
        tone: (form.dataset.toastTone as "brand") || "brand"
      });
      form.reset();
    };
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeFullscreen();
    };

    root.addEventListener("click", onClick);
    root.addEventListener("input", onInput);
    root.addEventListener("change", onChange);
    root.addEventListener("submit", onSubmit);
    document.addEventListener("keydown", onKeydown);
    cleanups.push(() => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("input", onInput);
      root.removeEventListener("change", onChange);
      root.removeEventListener("submit", onSubmit);
      document.removeEventListener("keydown", onKeydown);
    });

    // initial table states and character counters
    $all(root, "[data-table-root]").forEach((tableRoot) => updateTable(tableRoot));
    $all(root, "[data-counter]").forEach(updateCounter);
  }

  onMounted(() => nextTick(() => enhance()));
  onBeforeUnmount(() => {
    observer?.disconnect();
    cleanups.forEach((fn) => fn());
    cleanups = [];
  });
}
