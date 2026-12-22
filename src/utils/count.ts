import { formatNumber, parseCountable } from "@/composables/useCountUp";

export function animateCountElement(el: HTMLElement, duration = 820): void {
  const target = (el.textContent || "").trim();
  const parsed = parseCountable(target);
  if (!parsed) return;
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    if (progress < 1) {
      el.textContent = parsed.prefix + formatNumber(parsed.numeric * eased, parsed.decimals, parsed.grouping) + parsed.suffix;
      requestAnimationFrame(tick);
    } else {
      el.textContent = target;
    }
  };
  requestAnimationFrame(tick);
}

export function setupCountUpsIn(scope: ParentNode | null, selectors: string[]): void {
  if (!scope) return;
  const nodes = Array.from(scope.querySelectorAll<HTMLElement>(selectors.join(", ")));
  nodes.forEach((el) => {
    if (el.closest(".kpi, .kpi-ext, [data-no-countup]")) return;
    const original = (el.textContent || "").trim();
    if (!parseCountable(original)) return;
    el.dataset.countupFinal = original;
    el.textContent = "0";
    let played = false;
    const run = () => {
      if (played) return;
      played = true;
      el.textContent = original;
      animateCountElement(el);
    };
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = original;
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run();
        observer.disconnect();
      });
    }, { threshold: 0.35 });
    observer.observe(el);
  });
}
