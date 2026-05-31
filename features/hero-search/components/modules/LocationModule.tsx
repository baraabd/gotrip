"use client";

/**
 * LocationModule — destination segment + suggestions popover.
 * Reads/writes the shared engine via context; no local form state.
 */

import { Clock, MapPin, TrendingUp } from "lucide-react";
import { useRef } from "react";
import { useSearchEngineContext } from "../../context/SearchEngineContext";
import { SEARCH_TABS } from "../../config";
import { POPULAR_DESTINATIONS, RECENT_SEARCHES } from "../../data/suggestions";
import type { DestinationSuggestion } from "../../types";
import { PillSegment } from "../primitives/PillSegment";
import { Popover } from "../primitives/Popover";

const PANEL_ID = "gt-location-panel";

function SuggestionRow({
  suggestion,
  icon: Icon,
  onSelect,
}: {
  suggestion: DestinationSuggestion;
  icon: typeof MapPin;
  onSelect: (s: DestinationSuggestion) => void;
}): JSX.Element {
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(suggestion)}
        className="tw-flex tw-w-full tw-items-center tw-gap-3 tw-rounded-2xl tw-px-3 tw-py-2.5 tw-text-left tw-transition hover:tw-bg-surface-muted focus-visible:tw-outline-none focus-visible:tw-bg-surface-muted"
      >
        <span className="tw-flex tw-h-9 tw-w-9 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-xl tw-bg-surface-muted tw-text-ink-muted group-hover:tw-bg-surface">
          <Icon className="tw-h-4 tw-w-4" aria-hidden />
        </span>
        <span className="tw-min-w-0">
          <span className="tw-block tw-truncate tw-text-sm tw-font-semibold tw-text-ink">
            {suggestion.city}
            <span className="tw-font-normal tw-text-ink-subtle">
              {" · "}
              {suggestion.country}
            </span>
          </span>
          <span className="tw-block tw-truncate tw-text-xs tw-text-ink-subtle">
            {suggestion.meta}
          </span>
        </span>
      </button>
    </li>
  );
}

export function LocationModule({
  isAnyActive,
}: {
  isAnyActive: boolean;
}): JSX.Element {
  const { state, dispatch, isPanelOpen } = useSearchEngineContext();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const open = isPanelOpen("location");

  const placeholder =
    SEARCH_TABS.find((t) => t.id === state.activeTab)?.locationPlaceholder ??
    "Search destinations";

  const handleSelect = (s: DestinationSuggestion): void => {
    dispatch({ type: "SET_LOCATION", location: `${s.city}, ${s.country}` });
    dispatch({ type: "OPEN_PANEL", panel: "dates" }); // guided flow → next step
  };

  return (
    <div className="tw-relative tw-h-full tw-flex-[1.4]">
      <PillSegment
        ref={triggerRef}
        label="Where"
        ariaLabel="Choose a destination"
        controlsId={PANEL_ID}
        isActive={open}
        isAnyActive={isAnyActive}
        isPlaceholder={!state.location}
        onClick={() => dispatch({ type: "TOGGLE_PANEL", panel: "location" })}
      >
        {state.location || placeholder}
      </PillSegment>

      <Popover
        open={open}
        onClose={() => dispatch({ type: "CLOSE_PANEL" })}
        anchorRef={triggerRef}
        id={PANEL_ID}
        align="start"
        className="tw-w-[26rem] tw-max-w-[calc(100vw-2rem)]"
      >
        {/* In-panel free-text input keeps the experience keyboard-first. */}
        <div className="tw-flex tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-hairline tw-px-3 tw-py-2 focus-within:tw-border-brand">
          <MapPin className="tw-h-4 tw-w-4 tw-text-ink-subtle" aria-hidden />
          <input
            type="text"
            autoFocus
            value={state.location}
            onChange={(e) =>
              dispatch({ type: "SET_LOCATION", location: e.target.value })
            }
            placeholder={placeholder}
            aria-label="Destination"
            className="tw-w-full tw-bg-transparent tw-text-sm tw-text-ink tw-outline-none placeholder:tw-text-ink-subtle"
          />
        </div>

        {RECENT_SEARCHES.length > 0 && (
          <section className="tw-mt-3" aria-label="Recent searches">
            <h3 className="tw-px-3 tw-pb-1 tw-text-xs tw-font-bold tw-uppercase tw-tracking-wide tw-text-ink-subtle">
              Recent searches
            </h3>
            <ul>
              {RECENT_SEARCHES.map((s) => (
                <SuggestionRow
                  key={s.id}
                  suggestion={s}
                  icon={Clock}
                  onSelect={handleSelect}
                />
              ))}
            </ul>
          </section>
        )}

        <section className="tw-mt-1" aria-label="Popular destinations">
          <h3 className="tw-px-3 tw-pb-1 tw-text-xs tw-font-bold tw-uppercase tw-tracking-wide tw-text-ink-subtle">
            Popular destinations
          </h3>
          <ul>
            {POPULAR_DESTINATIONS.map((s) => (
              <SuggestionRow
                key={s.id}
                suggestion={s}
                icon={TrendingUp}
                onSelect={handleSelect}
              />
            ))}
          </ul>
        </section>
      </Popover>
    </div>
  );
}
