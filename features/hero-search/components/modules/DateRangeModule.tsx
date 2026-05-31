"use client";

/**
 * DateRangeModule — check-in / check-out segments sharing one dual-month
 * calendar popover. Month-navigation is local UI state; the selected range
 * lives in the engine (context). Two segments, one panel — clicking either
 * opens the same calendar (Booking.com / Airbnb behavior).
 */

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useSearchEngineContext } from "../../context/SearchEngineContext";
import { addMonths, formatShort, startOfDay } from "../../lib/date";
import { PillSegment } from "../primitives/PillSegment";
import { Popover } from "../primitives/Popover";
import { CalendarMonth } from "../primitives/CalendarMonth";

const PANEL_ID = "gt-dates-panel";

export function DateRangeModule({
  isAnyActive,
}: {
  isAnyActive: boolean;
}): JSX.Element {
  const { state, dispatch, isPanelOpen, nights } = useSearchEngineContext();
  const checkInRef = useRef<HTMLButtonElement>(null);
  const checkOutRef = useRef<HTMLButtonElement>(null);
  const open = isPanelOpen("dates");

  const today = useMemo(() => startOfDay(new Date()), []);
  const [leftMonth, setLeftMonth] = useState<Date>(
    () => state.dateRange.start ?? today,
  );
  const [hovered, setHovered] = useState<Date | null>(null);

  const canGoBack =
    leftMonth.getFullYear() > today.getFullYear() ||
    (leftMonth.getFullYear() === today.getFullYear() &&
      leftMonth.getMonth() > today.getMonth());

  return (
    <>
      {/* Check-in */}
      <div className="tw-relative tw-h-full tw-flex-1">
        <PillSegment
          ref={checkInRef}
          label="Check in"
          ariaLabel="Select check-in date"
          controlsId={PANEL_ID}
          isActive={open}
          isAnyActive={isAnyActive}
          isPlaceholder={!state.dateRange.start}
          onClick={() => dispatch({ type: "TOGGLE_PANEL", panel: "dates" })}
        >
          {state.dateRange.start ? formatShort(state.dateRange.start) : "Add dates"}
        </PillSegment>
      </div>

      {/* Check-out */}
      <div className="tw-relative tw-h-full tw-flex-1">
        <PillSegment
          ref={checkOutRef}
          label="Check out"
          ariaLabel="Select check-out date"
          controlsId={PANEL_ID}
          isActive={open}
          isAnyActive={isAnyActive}
          isPlaceholder={!state.dateRange.end}
          onClick={() => dispatch({ type: "OPEN_PANEL", panel: "dates" })}
        >
          {state.dateRange.end ? formatShort(state.dateRange.end) : "Add dates"}
        </PillSegment>

        <Popover
          open={open}
          onClose={() => dispatch({ type: "CLOSE_PANEL" })}
          anchorRef={checkInRef}
          id={PANEL_ID}
          align="stretch"
          className="tw-left-1/2 tw--translate-x-1/2 tw-w-[40rem] tw-max-w-[calc(100vw-2rem)] tw-p-5"
        >
          <div className="tw-mb-2 tw-flex tw-items-center tw-justify-between">
            <p className="tw-text-sm tw-font-semibold tw-text-ink">
              {nights ? `${nights} night${nights > 1 ? "s" : ""}` : "Select your dates"}
            </p>
            <button
              type="button"
              onClick={() => dispatch({ type: "CLEAR_DATES" })}
              className="tw-rounded-full tw-px-3 tw-py-1 tw-text-xs tw-font-semibold tw-text-ink-muted tw-underline-offset-2 hover:tw-underline disabled:tw-opacity-40"
              disabled={!state.dateRange.start}
            >
              Clear dates
            </button>
          </div>

          <div className="tw-relative tw-flex tw-gap-8">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => canGoBack && setLeftMonth((m) => addMonths(m, -1))}
              disabled={!canGoBack}
              className="tw-absolute tw-left-0 tw-top-0 tw-flex tw-h-8 tw-w-8 tw-items-center tw-justify-center tw-rounded-full tw-text-ink-muted tw-transition hover:tw-bg-surface-muted disabled:tw-opacity-30"
            >
              <ChevronLeft className="tw-h-5 tw-w-5" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setLeftMonth((m) => addMonths(m, 1))}
              className="tw-absolute tw-right-0 tw-top-0 tw-flex tw-h-8 tw-w-8 tw-items-center tw-justify-center tw-rounded-full tw-text-ink-muted tw-transition hover:tw-bg-surface-muted"
            >
              <ChevronRight className="tw-h-5 tw-w-5" aria-hidden />
            </button>

            <CalendarMonth
              month={leftMonth}
              range={state.dateRange}
              preview={hovered}
              minDate={today}
              onSelectDay={(day) => dispatch({ type: "SELECT_DAY", day })}
              onHoverDay={setHovered}
            />
            <CalendarMonth
              month={addMonths(leftMonth, 1)}
              range={state.dateRange}
              preview={hovered}
              minDate={today}
              onSelectDay={(day) => dispatch({ type: "SELECT_DAY", day })}
              onHoverDay={setHovered}
            />
          </div>
        </Popover>
      </div>
    </>
  );
}
