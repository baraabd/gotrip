"use client";

/**
 * MobileSearchModal — full-screen, progressively-disclosed search for < md.
 *
 * Reuses the SAME engine state (via context) and the SAME primitives
 * (CalendarMonth, Stepper, suggestions) as the desktop pill — only the layout
 * differs. The `activePanel` field doubles as the accordion's expanded step, so
 * there is literally one source of truth across breakpoints.
 *
 * A11y: role=dialog + aria-modal, focus trap, Escape-to-close, body scroll lock.
 */

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin, X } from "lucide-react";
import { useMemo, useRef } from "react";
import { useSearchEngineContext } from "../../context/SearchEngineContext";
import { GUEST_CONSTRAINTS, SEARCH_TABS } from "../../config";
import { POPULAR_DESTINATIONS } from "../../data/suggestions";
import { addMonths, formatShort, startOfDay } from "../../lib/date";
import type { ActivePanel } from "../../types";
import { cn } from "../../lib/cn";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { SearchTabs } from "../SearchTabs";
import { CalendarMonth } from "../primitives/CalendarMonth";
import { Stepper } from "../primitives/Stepper";
import { SearchCTA } from "../modules/SearchCTA";

interface AccordionStepProps {
  panel: Exclude<ActivePanel, null>;
  title: string;
  summary: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function AccordionStep({
  panel,
  title,
  summary,
  open,
  onToggle,
  children,
}: AccordionStepProps): JSX.Element {
  const headerId = `gt-m-${panel}-header`;
  const regionId = `gt-m-${panel}-region`;
  return (
    <div className="tw-overflow-hidden tw-rounded-card tw-border tw-border-hairline tw-bg-surface">
      <button
        type="button"
        id={headerId}
        aria-expanded={open}
        aria-controls={regionId}
        onClick={onToggle}
        className="tw-flex tw-w-full tw-items-center tw-justify-between tw-px-4 tw-py-4 tw-text-left"
      >
        <span className="tw-text-sm tw-font-bold tw-uppercase tw-tracking-wide tw-text-ink-muted">
          {title}
        </span>
        <span className="tw-flex tw-items-center tw-gap-2">
          {!open && (
            <span className="tw-max-w-[10rem] tw-truncate tw-text-sm tw-font-semibold tw-text-ink">
              {summary}
            </span>
          )}
          <ChevronDown
            className={cn(
              "tw-h-5 tw-w-5 tw-text-ink-subtle tw-transition-transform",
              open && "tw-rotate-180",
            )}
            aria-hidden
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={regionId}
            role="region"
            aria-labelledby={headerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="tw-px-4 tw-pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MobileSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}): JSX.Element {
  const { state, dispatch, totalGuests, nights } = useSearchEngineContext();
  const dialogRef = useRef<HTMLDivElement>(null);
  const today = useMemo(() => startOfDay(new Date()), []);
  const [leftMonth] = [state.dateRange.start ?? today];

  useFocusTrap(dialogRef, open, onClose);
  useBodyScrollLock(open);

  const toggle = (panel: Exclude<ActivePanel, null>): void =>
    dispatch({ type: "TOGGLE_PANEL", panel });

  const placeholder =
    SEARCH_TABS.find((t) => t.id === state.activeTab)?.locationPlaceholder ?? "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="tw-fixed tw-inset-0 tw-z-[100] md:tw-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Scrim */}
          <div
            className="tw-absolute tw-inset-0 tw-bg-ink/40 tw-backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal
            aria-label="Search GoTrip"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="tw-absolute tw-inset-x-0 tw-bottom-0 tw-top-10 tw-flex tw-flex-col tw-rounded-t-card tw-bg-surface-muted tw-shadow-card"
          >
            {/* Header */}
            <header className="tw-flex tw-items-center tw-justify-between tw-px-4 tw-py-4">
              <h2 className="tw-text-base tw-font-bold tw-text-ink">Search</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="tw-flex tw-h-9 tw-w-9 tw-items-center tw-justify-center tw-rounded-full tw-border tw-border-hairline tw-bg-surface tw-text-ink"
              >
                <X className="tw-h-5 tw-w-5" aria-hidden />
              </button>
            </header>

            <div className="tw-flex tw-justify-center tw-px-4 tw-pb-3">
              <SearchTabs idPrefix="gt-mobile" />
            </div>

            {/* Scrollable steps */}
            <div className="tw-flex-1 tw-space-y-3 tw-overflow-y-auto tw-px-4 tw-pb-4">
              <AccordionStep
                panel="location"
                title="Where"
                summary={state.location || "Anywhere"}
                open={state.activePanel === "location"}
                onToggle={() => toggle("location")}
              >
                <div className="tw-mb-3 tw-flex tw-items-center tw-gap-2 tw-rounded-2xl tw-border tw-border-hairline tw-px-3 tw-py-3 focus-within:tw-border-brand">
                  <MapPin className="tw-h-4 tw-w-4 tw-text-ink-subtle" aria-hidden />
                  <input
                    type="text"
                    value={state.location}
                    onChange={(e) =>
                      dispatch({ type: "SET_LOCATION", location: e.target.value })
                    }
                    placeholder={placeholder}
                    aria-label="Destination"
                    className="tw-w-full tw-bg-transparent tw-text-base tw-text-ink tw-outline-none placeholder:tw-text-ink-subtle"
                  />
                </div>
                <ul className="tw-space-y-1">
                  {POPULAR_DESTINATIONS.slice(0, 4).map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => {
                          dispatch({
                            type: "SET_LOCATION",
                            location: `${s.city}, ${s.country}`,
                          });
                          dispatch({ type: "OPEN_PANEL", panel: "dates" });
                        }}
                        className="tw-flex tw-w-full tw-items-center tw-gap-3 tw-rounded-2xl tw-px-2 tw-py-2 tw-text-left hover:tw-bg-surface-muted"
                      >
                        <MapPin className="tw-h-4 tw-w-4 tw-text-ink-subtle" aria-hidden />
                        <span className="tw-text-sm tw-font-medium tw-text-ink">
                          {s.city}, {s.country}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </AccordionStep>

              <AccordionStep
                panel="dates"
                title="When"
                summary={
                  state.dateRange.start
                    ? `${formatShort(state.dateRange.start)}${
                        state.dateRange.end
                          ? ` – ${formatShort(state.dateRange.end)}`
                          : ""
                      }`
                    : "Add dates"
                }
                open={state.activePanel === "dates"}
                onToggle={() => toggle("dates")}
              >
                <CalendarMonth
                  month={leftMonth}
                  range={state.dateRange}
                  minDate={today}
                  onSelectDay={(day) => dispatch({ type: "SELECT_DAY", day })}
                />
                <div className="tw-mt-3">
                  <CalendarMonth
                    month={addMonths(leftMonth, 1)}
                    range={state.dateRange}
                    minDate={today}
                    onSelectDay={(day) => dispatch({ type: "SELECT_DAY", day })}
                  />
                </div>
              </AccordionStep>

              <AccordionStep
                panel="guests"
                title="Who"
                summary={`${totalGuests} guest${totalGuests !== 1 ? "s" : ""}`}
                open={state.activePanel === "guests"}
                onToggle={() => toggle("guests")}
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
                      onDecrement={() =>
                        dispatch({ type: "ADJUST_GUEST", category: c.id, delta: -1 })
                      }
                      onIncrement={() =>
                        dispatch({ type: "ADJUST_GUEST", category: c.id, delta: 1 })
                      }
                    />
                  ))}
                </div>
              </AccordionStep>
            </div>

            {/* Sticky footer */}
            <footer className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-border-t tw-border-hairline tw-bg-surface tw-px-4 tw-py-3">
              <button
                type="button"
                onClick={() => dispatch({ type: "RESET" })}
                className="tw-text-sm tw-font-semibold tw-text-ink tw-underline-offset-2 hover:tw-underline"
              >
                Clear all
              </button>
              <div onClick={onClose} className="tw-flex-1">
                <SearchCTA expanded className="tw-w-full" />
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
