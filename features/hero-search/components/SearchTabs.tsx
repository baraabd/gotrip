"use client";

/**
 * SearchTabs — category switcher seated on the top edge of the search card.
 * Uses a shared layout animation (Framer `layoutId`) so the active "pill"
 * glides between tabs. Implements the WAI-ARIA Tabs pattern with roving
 * focus and arrow-key navigation.
 */

import { motion } from "framer-motion";
import { useRef } from "react";
import { useSearchEngineContext } from "../context/SearchEngineContext";
import { SEARCH_TABS } from "../config";
import type { SearchCategory } from "../types";
import { cn } from "../lib/cn";

export function SearchTabs({ idPrefix }: { idPrefix: string }): JSX.Element {
  const { state, dispatch } = useSearchEngineContext();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: React.KeyboardEvent, index: number): void => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (index + dir + SEARCH_TABS.length) % SEARCH_TABS.length;
    const tab = SEARCH_TABS[next];
    if (!tab) return;
    dispatch({ type: "SET_TAB", tab: tab.id });
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Search categories"
      className="tw-flex tw-gap-1 tw-rounded-full tw-bg-surface tw-p-1 tw-shadow-card"
    >
      {SEARCH_TABS.map((tab, index) => {
        const selected = state.activeTab === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[index] = el;
            }}
            role="tab"
            id={`${idPrefix}-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => dispatch({ type: "SET_TAB", tab: tab.id as SearchCategory })}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "tw-relative tw-flex tw-items-center tw-gap-2 tw-rounded-full tw-px-4 tw-py-2 tw-text-sm tw-font-semibold tw-transition-colors",
              "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/40",
              selected ? "tw-text-brand-fg" : "tw-text-ink-muted hover:tw-text-ink",
            )}
          >
            {selected && (
              <motion.span
                layoutId={`${idPrefix}-active-tab`}
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
                className="tw-absolute tw-inset-0 tw--z-0 tw-rounded-full tw-bg-brand"
              />
            )}
            <span className="tw-relative tw-z-10 tw-flex tw-items-center tw-gap-2">
              <Icon className="tw-h-4 tw-w-4" aria-hidden />
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
