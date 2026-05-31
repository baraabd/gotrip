"use client";

/**
 * useSearchEngine — the single, authoritative state machine for the search UI.
 *
 * All complex form state (location, date range, guest counts, open panel) is
 * funneled through one typed reducer instead of scattered useState hooks. This
 * gives us: predictable transitions, trivial testability, time-travel-friendly
 * actions, and zero prop-drilling when paired with the context provider.
 */

import { useCallback, useMemo, useReducer } from "react";
import type {
  GuestCounts,
  SearchAction,
  SearchEngineState,
  SearchQuery,
} from "../types";
import { GUEST_CONSTRAINTS } from "../config";
import { diffInNights, isBefore, isSameDay, startOfDay, toISODate } from "../lib/date";

export const INITIAL_STATE: SearchEngineState = {
  activeTab: "hotels",
  location: "",
  dateRange: { start: null, end: null },
  guests: { adults: 2, children: 0, rooms: 1 },
  activePanel: null,
};

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

function adjustGuests(
  guests: GuestCounts,
  category: keyof GuestCounts,
  delta: 1 | -1,
): GuestCounts {
  const constraint = GUEST_CONSTRAINTS.find((c) => c.id === category);
  if (!constraint) return guests;
  return {
    ...guests,
    [category]: clamp(guests[category] + delta, constraint.min, constraint.max),
  };
}

/**
 * Range selection logic (Airbnb-style):
 *  - no start, or a full range already chosen → begin a new range
 *  - start chosen, click an earlier/equal day → restart from that day
 *  - start chosen, click a later day → complete the range
 */
function selectDay(state: SearchEngineState, rawDay: Date): SearchEngineState {
  const day = startOfDay(rawDay);
  const { start, end } = state.dateRange;

  if (!start || (start && end)) {
    return { ...state, dateRange: { start: day, end: null } };
  }
  if (isBefore(day, start) || isSameDay(day, start)) {
    return { ...state, dateRange: { start: day, end: null } };
  }
  return { ...state, dateRange: { start, end: day } };
}

export function searchReducer(
  state: SearchEngineState,
  action: SearchAction,
): SearchEngineState {
  switch (action.type) {
    case "SET_TAB":
      return state.activeTab === action.tab
        ? state
        : { ...state, activeTab: action.tab, activePanel: null };

    case "SET_LOCATION":
      return { ...state, location: action.location };

    case "SELECT_DAY":
      return selectDay(state, action.day);

    case "CLEAR_DATES":
      return { ...state, dateRange: { start: null, end: null } };

    case "ADJUST_GUEST":
      return {
        ...state,
        guests: adjustGuests(state.guests, action.category, action.delta),
      };

    case "OPEN_PANEL":
      return { ...state, activePanel: action.panel };

    case "TOGGLE_PANEL":
      return {
        ...state,
        activePanel: state.activePanel === action.panel ? null : action.panel,
      };

    case "CLOSE_PANEL":
      return state.activePanel === null ? state : { ...state, activePanel: null };

    case "RESET":
      return INITIAL_STATE;

    /* istanbul ignore next — exhaustiveness guard */
    default: {
      const _exhaustive: never = action;
      return state;
    }
  }
}

export interface UseSearchEngineResult {
  state: SearchEngineState;
  dispatch: React.Dispatch<SearchAction>;
  totalGuests: number;
  nights: number | null;
  buildQuery: () => SearchQuery;
}

export function useSearchEngine(
  initial: SearchEngineState = INITIAL_STATE,
): UseSearchEngineResult {
  const [state, dispatch] = useReducer(searchReducer, initial);

  const totalGuests = useMemo(
    () => state.guests.adults + state.guests.children,
    [state.guests.adults, state.guests.children],
  );

  const nights = useMemo(() => {
    const { start, end } = state.dateRange;
    return start && end ? diffInNights(start, end) : null;
  }, [state.dateRange]);

  const buildQuery = useCallback<() => SearchQuery>(
    () => ({
      category: state.activeTab,
      location: state.location.trim(),
      checkIn: toISODate(state.dateRange.start),
      checkOut: toISODate(state.dateRange.end),
      guests: state.guests,
    }),
    [state.activeTab, state.location, state.dateRange, state.guests],
  );

  return { state, dispatch, totalGuests, nights, buildQuery };
}
