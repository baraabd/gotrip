"use client";

/**
 * MobileSearchTrigger — the collapsed "Where to?" affordance shown < md.
 * Opens the full-screen modal. Reflects current selections as a sub-label so
 * users see their in-progress query without expanding.
 */

import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchEngineContext } from "../../context/SearchEngineContext";
import { formatShort } from "../../lib/date";

export function MobileSearchTrigger({
  onOpen,
}: {
  onOpen: () => void;
}): JSX.Element {
  const { state, totalGuests } = useSearchEngineContext();
  const { start, end } = state.dateRange;

  const subLabel = [
    state.location || "Anywhere",
    start ? (end ? `${formatShort(start)} – ${formatShort(end)}` : formatShort(start)) : "Any week",
    `${totalGuests} guest${totalGuests !== 1 ? "s" : ""}`,
  ].join(" · ");

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label="Open search"
      className="tw-flex tw-w-full tw-items-center tw-gap-3 tw-rounded-pill tw-border tw-border-hairline tw-bg-surface tw-px-5 tw-py-3 tw-text-left tw-shadow-card tw-transition active:tw-scale-[0.99]"
    >
      <Search className="tw-h-5 tw-w-5 tw-text-brand" strokeWidth={2.5} aria-hidden />
      <span className="tw-min-w-0 tw-flex-1">
        <span className="tw-block tw-text-sm tw-font-bold tw-text-ink">Where to?</span>
        <span className="tw-block tw-truncate tw-text-xs tw-text-ink-subtle">
          {subLabel}
        </span>
      </span>
      <span className="tw-flex tw-h-9 tw-w-9 tw-items-center tw-justify-center tw-rounded-full tw-border tw-border-hairline tw-text-ink-muted">
        <SlidersHorizontal className="tw-h-4 tw-w-4" aria-hidden />
      </span>
    </button>
  );
}
