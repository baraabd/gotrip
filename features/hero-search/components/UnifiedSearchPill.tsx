"use client";

/**
 * UnifiedSearchPill — the Airbnb-inspired single pill that composes all input
 * modules behind subtle separators. It owns NO form state; it only:
 *   • reads `activePanel` from the engine to drive the focus-dim treatment
 *   • lays out the modules + the trailing CTA
 * Adding/removing a module is a one-line change here (composition over config).
 */

import { useSearchEngineContext } from "../context/SearchEngineContext";
import { cn } from "../lib/cn";
import { LocationModule } from "./modules/LocationModule";
import { DateRangeModule } from "./modules/DateRangeModule";
import { GuestModule } from "./modules/GuestModule";
import { SearchCTA } from "./modules/SearchCTA";

function Separator({ dimmed }: { dimmed: boolean }): JSX.Element {
  return (
    <span
      aria-hidden
      className={cn(
        "tw-mx-1 tw-my-2 tw-w-px tw-self-stretch tw-bg-hairline tw-transition-opacity",
        dimmed ? "tw-opacity-0" : "tw-opacity-100",
      )}
    />
  );
}

export function UnifiedSearchPill(): JSX.Element {
  const { state } = useSearchEngineContext();
  const isAnyActive = state.activePanel !== null;

  return (
    <div
      className={cn(
        "tw-flex tw-h-[4.75rem] tw-items-stretch tw-rounded-pill tw-border tw-p-1.5 tw-transition-colors tw-duration-200",
        isAnyActive
          ? "tw-border-hairline tw-bg-surface-muted"
          : "tw-border-hairline tw-bg-surface",
      )}
    >
      <LocationModule isAnyActive={isAnyActive} />
      <Separator dimmed={isAnyActive} />
      <DateRangeModule isAnyActive={isAnyActive} />
      <Separator dimmed={isAnyActive} />
      <GuestModule isAnyActive={isAnyActive} />

      <div className="tw-flex tw-items-center tw-pl-1.5 tw-pr-1">
        <SearchCTA expanded />
      </div>
    </div>
  );
}
