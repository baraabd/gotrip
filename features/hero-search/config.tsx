/**
 * Static, declarative configuration for the search engine.
 * Driving the UI from data (not hardcoded JSX) keeps components open for
 * extension and closed for modification (OCP) — add a tab by adding a row.
 */

import {
  BedDouble,
  CarFront,
  Plane,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type {
  GuestConstraint,
  SearchTabDefinition,
} from "./types";

export const SEARCH_TABS: readonly SearchTabDefinition[] = [
  {
    id: "hotels",
    label: "Hotels",
    icon: BedDouble,
    locationPlaceholder: "Search destinations or hotels",
  },
  {
    id: "flights",
    label: "Flights",
    icon: Plane,
    locationPlaceholder: "Where do you want to fly?",
  },
  {
    id: "cars",
    label: "Cars",
    icon: CarFront,
    locationPlaceholder: "Pick-up city or airport",
  },
  {
    id: "activities",
    label: "Activities",
    icon: Sparkles,
    locationPlaceholder: "Find tours & experiences",
  },
] as const;

export const GUEST_CONSTRAINTS: readonly GuestConstraint[] = [
  { id: "adults", label: "Adults", hint: "Ages 13 or above", min: 1, max: 16 },
  { id: "children", label: "Children", hint: "Ages 2–12", min: 0, max: 10 },
  { id: "rooms", label: "Rooms", hint: "Up to 8 rooms", min: 1, max: 8 },
] as const;

export const SCROLL_TRANSITION_THRESHOLD = 50;
export const MOBILE_BREAKPOINT = "(max-width: 767px)";

export type { LucideIcon };
