export const CALENDAR_WEEKDAYS = ["一", "二", "三", "四", "五", "六", "日"] as const;

export interface CalendarCell {
  key: string;
  day: number;
  iso?: string;
  muted?: boolean;
}

export function pad2(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseISODate(value: string, fallback = "2025-05-20"): Date {
  const source = value || fallback;
  const [y, m, d] = source.split("-").map(Number);
  return new Date(y || 2025, (m || 1) - 1, d || 1);
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addMonths(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1);
}

export function formatMonthLabel(date: Date): string {
  return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月`;
}

export function buildMonthCells(month: Date): CalendarCell[] {
  const y = month.getFullYear();
  const m = month.getMonth();
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();
  const cells: CalendarCell[] = [];
  for (let i = 0; i < firstDow; i++) {
    cells.push({ key: `${y}-${m}-p${i}`, day: prevDays - firstDow + i + 1, muted: true });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = toISODate(new Date(y, m, day));
    cells.push({ key: iso, day, iso });
  }
  const total = firstDow + daysInMonth;
  const rest = (7 - (total % 7)) % 7;
  for (let i = 1; i <= rest; i++) cells.push({ key: `${y}-${m}-n${i}`, day: i, muted: true });
  return cells;
}
