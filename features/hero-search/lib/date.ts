/**
 * Pure, dependency-free date helpers for the calendar module.
 * Kept framework-agnostic and side-effect-free so they are trivially testable.
 */

export const startOfDay = (d: Date): Date =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const isSameDay = (a: Date | null, b: Date | null): boolean =>
  !!a && !!b && a.toDateString() === b.toDateString();

export const isBefore = (a: Date, b: Date): boolean =>
  startOfDay(a).getTime() < startOfDay(b).getTime();

export const isAfter = (a: Date, b: Date): boolean =>
  startOfDay(a).getTime() > startOfDay(b).getTime();

export const addMonths = (d: Date, n: number): Date =>
  new Date(d.getFullYear(), d.getMonth() + n, 1);

export const diffInNights = (start: Date, end: Date): number =>
  Math.round(
    (startOfDay(end).getTime() - startOfDay(start).getTime()) / 86_400_000,
  );

export const toISODate = (d: Date | null): string | null =>
  d
    ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate(),
      ).padStart(2, "0")}`
    : null;

const SHORT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

export const formatShort = (d: Date | null): string =>
  d ? SHORT.format(d) : "";

const MONTH_TITLE = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

export const formatMonthTitle = (d: Date): string => MONTH_TITLE.format(d);

export const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

/**
 * Returns the 6×7 day matrix for a given month, padding leading/trailing days
 * with `null` so the grid never causes layout shift between months.
 */
export function buildMonthMatrix(visibleMonth: Date): Array<Date | null> {
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: Array<Date | null> = [];
  for (let i = 0; i < firstWeekday; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
