"use client";

/**
 * SearchEngineProvider — the spine of the Compound Component pattern.
 *
 * It owns one useSearchEngine() instance and exposes state + derived selectors
 * to every descendant (desktop pill, mobile modal, summary badges) through
 * context. Children compose freely without prop-drilling, and any sub-component
 * can be rearranged or replaced without touching siblings (Open/Closed).
 */

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import type {
  ActivePanel,
  SearchEngineContextValue,
  SearchEngineState,
  SearchQuery,
} from "../types";
import { INITIAL_STATE, useSearchEngine } from "../hooks/useSearchEngine";

const SearchEngineContext = createContext<SearchEngineContextValue | null>(null);

export interface SearchEngineProviderProps {
  children: ReactNode;
  initialState?: SearchEngineState;
  /** Host-supplied submit handler — the feature is agnostic to routing/fetching. */
  onSubmit?: (query: SearchQuery) => void;
}

export function SearchEngineProvider({
  children,
  initialState = INITIAL_STATE,
  onSubmit,
}: SearchEngineProviderProps): JSX.Element {
  const { state, dispatch, totalGuests, nights, buildQuery } =
    useSearchEngine(initialState);

  const isPanelOpen = useCallback(
    (panel: Exclude<ActivePanel, null>): boolean => state.activePanel === panel,
    [state.activePanel],
  );

  const handleSubmit = useCallback(
    (query: SearchQuery): void => {
      if (onSubmit) {
        onSubmit(query);
        return;
      }
      // Sensible default for the demo: log the structured payload.
      if (typeof console !== "undefined") {
        // eslint-disable-next-line no-console
        console.info("[GoTrip] search submitted", query);
      }
    },
    [onSubmit],
  );

  const value = useMemo<SearchEngineContextValue>(
    () => ({
      state,
      dispatch,
      totalGuests,
      nights,
      isPanelOpen,
      buildQuery,
      onSubmit: handleSubmit,
    }),
    [state, dispatch, totalGuests, nights, isPanelOpen, buildQuery, handleSubmit],
  );

  return (
    <SearchEngineContext.Provider value={value}>
      {children}
    </SearchEngineContext.Provider>
  );
}

/** Strict consumer — throws if used outside the provider (fail fast in dev). */
export function useSearchEngineContext(): SearchEngineContextValue {
  const ctx = useContext(SearchEngineContext);
  if (!ctx) {
    throw new Error(
      "useSearchEngineContext must be used within <SearchEngineProvider>.",
    );
  }
  return ctx;
}
