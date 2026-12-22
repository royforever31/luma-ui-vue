import { onBeforeUnmount, ref } from "vue";

export const KPI_DURATION = 820;

export interface ParsedNumber {
  prefix: string;
  numeric: number;
  decimals: number;
  grouping: boolean;
  suffix: string;
}

export function parseCountable(text: string): ParsedNumber | null {
  const match = String(text).match(/^(\s*[^\d-]*)(-?[\d,]+(?:\.\d+)?)([\s\S]*)$/);
  if (!match) return null;
  const numeric = parseFloat(match[2].replace(/,/g, ""));
  if (!Number.isFinite(numeric)) return null;
  return {
    prefix: match[1],
    numeric,
    decimals: (match[2].split(".")[1] || "").length,
    grouping: match[2].includes(","),
    suffix: match[3]
  };
}

export function formatNumber(value: number, decimals: number, grouping: boolean): string {
  const fixed = value.toFixed(decimals);
  const parts = fixed.split(".");
  if (grouping) parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return parts.join(".");
}

export function useCountUp(target: string) {
  const display = ref(target);
  const done = ref(false);
  let raf = 0;
  let started = false;
  const parsed = parseCountable(target);

  function start(duration = KPI_DURATION) {
    if (started || !parsed) { display.value = target; done.value = true; return; }
    started = true;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (progress < 1) {
        display.value = parsed.prefix + formatNumber(parsed.numeric * eased, parsed.decimals, parsed.grouping) + parsed.suffix;
        raf = requestAnimationFrame(tick);
      } else {
        display.value = target;
        done.value = true;
      }
    };
    raf = requestAnimationFrame(tick);
  }

  function reset() {
    started = false;
    done.value = false;
    display.value = target;
  }

  onBeforeUnmount(() => cancelAnimationFrame(raf));
  return { display, done, start, reset };
}
