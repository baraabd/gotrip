"use client";

/**
 * GuestModule — guests/rooms segment with a stepper popover.
 * Pure consumer of the engine: maps GUEST_CONSTRAINTS → <Stepper/> rows and
 * dispatches ADJUST_GUEST. Summary text is derived, never stored.
 */

import { useRef } from "react";
import { useSearchEngineContext } from "../../context/SearchEngineContext";
import { GUEST_CONSTRAINTS } from "../../config";
import type { GuestCategory } from "../../types";
import { PillSegment } from "../primitives/PillSegment";
import { Popover } from "../primitives/Popover";
import { Stepper } from "../primitives/Stepper";

const PANEL_ID = "gt-guests-panel";

function summarize(adults: number, children: number, rooms: number): string {
  const guests = adults + children;
  const g = `${guests} guest${guests !== 1 ? "s" : ""}`;
  const r = `${rooms} room${rooms !== 1 ? "s" : ""}`;
  return `${g} · ${r}`;
}

export function GuestModule({
  isAnyActive,
}: {
  isAnyActive: boolean;
}): JSX.Element {
  const { state, dispatch, isPanelOpen, totalGuests } = useSearchEngineContext();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const open = isPanelOpen("guests");
  const { adults, children, rooms } = state.guests;

  const adjust = (category: GuestCategory, delta: 1 | -1): void =>
    dispatch({ type: "ADJUST_GUEST", category, delta });

  return (
    <div className="tw-relative tw-h-full tw-flex-1">
      <PillSegment
        ref={triggerRef}
        label="Who"
        ariaLabel="Select number of guests and rooms"
        controlsId={PANEL_ID}
        isActive={open}
        isAnyActive={isAnyActive}
        isPlaceholder={totalGuests === 0}
        onClick={() => dispatch({ type: "TOGGLE_PANEL", panel: "guests" })}
      >
        {summarize(adults, children, rooms)}
      </PillSegment>

      <Popover
        open={open}
        onClose={() => dispatch({ type: "CLOSE_PANEL" })}
        anchorRef={triggerRef}
        id={PANEL_ID}
        align="end"
        className="tw-w-[22rem] tw-max-w-[calc(100vw-2rem)] tw-p-4"
      >
        <div className="tw-divide-y tw-divide-hairline">
          {GUEST_CONSTRAINTS.map((c) => (
            <Stepper
              key={c.id}
              label={c.label}
              hint={c.hint}
              value={state.guests[c.id]}
              min={c.min}
              max={c.max}
              onDecrement={() => adjust(c.id, -1)}
              onIncrement={() => adjust(c.id, 1)}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => dispatch({ type: "CLOSE_PANEL" })}
          className="tw-mt-3 tw-w-full tw-rounded-full tw-bg-ink tw-py-2.5 tw-text-sm tw-font-semibold tw-text-surface tw-transition hover:tw-opacity-90"
        >
          Done
        </button>
      </Popover>
    </div>
  );
}
