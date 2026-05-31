"use client";

/**
 * FloatingSearchEngine — the elevated card overlapping the hero's bottom edge.
 *
 * Orchestration only (Composition Root for the search UI):
 *   • desktop (≥ md): SearchTabs + UnifiedSearchPill with a cross-fade between
 *     categories
 *   • mobile (< md): a single trigger that opens the full-screen modal
 * It picks the layout from one media query and never duplicates state — both
 * paths read the same engine through context.
 */

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { MOBILE_BREAKPOINT } from "../config";
import { useSearchEngineContext } from "../context/SearchEngineContext";
import { SearchTabs } from "./SearchTabs";
import { UnifiedSearchPill } from "./UnifiedSearchPill";
import { MobileSearchTrigger } from "./mobile/MobileSearchTrigger";
import { MobileSearchModal } from "./mobile/MobileSearchModal";

export function FloatingSearchEngine(): JSX.Element {
  const { state, dispatch } = useSearchEngineContext();
  const isMobile = useMediaQuery(MOBILE_BREAKPOINT);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <section
      aria-label="Search for stays, flights, cars and activities"
      className="tw-pointer-events-auto tw-w-full tw-max-w-shell tw-px-4"
    >
      {/* ---------- Desktop / tablet: tabs + pill ---------- */}
      <div className="tw-hidden md:tw-block">
        <div className="tw-mx-auto tw--mb-7 tw-flex tw-w-fit tw-justify-center">
          <SearchTabs idPrefix="gt-desktop" />
        </div>

        <div
          id="gt-desktop-panel"
          role="tabpanel"
          aria-labelledby={`gt-desktop-tab-${state.activeTab}`}
          className="tw-rounded-card tw-bg-surface tw-p-5 tw-pt-10 tw-shadow-card"
        >
          {/* Cross-fade when switching category. The pill itself persists for
              instant interaction; the keyed wrapper animates content swaps. */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={state.activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <UnifiedSearchPill />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ---------- Mobile: collapsed trigger + modal ---------- */}
      <div className="md:tw-hidden">
        <MobileSearchTrigger
          onOpen={() => {
            dispatch({ type: "OPEN_PANEL", panel: "location" });
            setMobileOpen(true);
          }}
        />
        {isMobile && (
          <MobileSearchModal
            open={mobileOpen}
            onClose={() => {
              dispatch({ type: "CLOSE_PANEL" });
              setMobileOpen(false);
            }}
          />
        )}
      </div>
    </section>
  );
}
