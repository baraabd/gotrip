"use client";

/**
 * CalendarMonth — renders one month grid. Stateless & pure: it receives the
 * selected range + a day handler and paints accordingly. Range-highlighting and
 * past-day disabling are computed per cell. The 6-row matrix is fixed-height to
 * guarantee zero layout shift when navigating months (CLS = 0).
 */

import { cn } from "../../lib/cn";
import {
  buildMonthMatrix,
  formatMonthTitle,
  isAfter,
  isBefore,
  isSameDay,
  startOfDay,
  WEEKDAY_LABELS,
} from "../../lib/date";
import type { DateRange } from "../../types";

export interface CalendarMonthProps {
  month: Date;
  range: DateRange;
  /** Hovered day for live range preview (optional). */
  preview?: Date | null;
  minDate: Date;
  onSelectDay: (day: Date) => void;
  onHoverDay?: (day: Date | null) => void;
}

export function CalendarMonth({
  month,
  range,
  preview,
  minDate,
  onSelectDay,
  onHoverDay,
}: CalendarMonthProps): JSX.Element {
  const cells = buildMonthMatrix(month);
  const today = startOfDay(minDate);

  const inRange = (day: Date): boolean => {
    const { start, end } = range;
    const effectiveEnd = end ?? (start && preview ? preview : null);
    if (!start || !effectiveEnd) return false;
    const lo = isBefore(start, effectiveEnd) ? start : effectiveEnd;
    const hi = isBefore(start, effectiveEnd) ? effectiveEnd : start;
    return isAfter(day, lo) && isBefore(day, hi);
  };

  return (
    <div className="tw-w-full">
      <h4 className="tw-mb-3 tw-text-center tw-text-sm tw-font-semibold tw-text-ink">
        {formatMonthTitle(month)}
      </h4>

      <div
        className="tw-grid tw-grid-cols-7 tw-gap-y-1"
        role="grid"
        aria-label={formatMonthTitle(month)}
      >
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            role="columnheader"
            className="tw-pb-1 tw-text-center tw-text-[0.7rem] tw-font-semibold tw-text-ink-subtle"
          >
            {label}
          </div>
        ))}

        {cells.map((day, idx) => {
          if (!day) return <div key={`pad-${idx}`} aria-hidden />;

          const disabled = isBefore(day, today);
          const isStart = isSameDay(day, range.start);
          const isEnd = isSameDay(day, range.end);
          const isEndpoint = isStart || isEnd;
          const between = inRange(day);

          return (
            <div
              key={day.toISOString()}
              className={cn(
                "tw-relative tw-flex tw-justify-center",
                between && "tw-bg-brand/10",
                isStart && range.end && "tw-rounded-l-full tw-bg-brand/10",
                isEnd && "tw-rounded-r-full tw-bg-brand/10",
              )}
            >
              <button
                type="button"
                role="gridcell"
                disabled={disabled}
                aria-pressed={isEndpoint}
                aria-label={day.toDateString()}
                onClick={() => onSelectDay(day)}
                onMouseEnter={() => onHoverDay?.(day)}
                onMouseLeave={() => onHoverDay?.(null)}
                className={cn(
                  "tw-flex tw-h-9 tw-w-9 tw-items-center tw-justify-center tw-rounded-full tw-text-sm tw-transition",
                  "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/40",
                  disabled &&
                    "tw-cursor-not-allowed tw-text-ink-subtle/50 tw-line-through",
                  !disabled && !isEndpoint && "tw-text-ink hover:tw-bg-brand/15",
                  isEndpoint &&
                    "tw-bg-brand tw-font-semibold tw-text-brand-fg hover:tw-bg-brand-hover",
                )}
              >
                {day.getDate()}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
