/**
 * Route-segment layout for the Hero Search demo.
 * Importing the Tailwind entrypoint here (not in the root layout) keeps the
 * modern utility layer scoped to this segment — the legacy Bootstrap pages are
 * never affected. Tailwind is prefixed + preflight-free, so even global load
 * would be additive-only; scoping is belt-and-suspenders.
 */
import "@/styles/tailwind.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "GoTrip — Find Your Dream Luxury Hotel",
  description:
    "Search luxury hotels, flights, cars and activities across the world's most coveted destinations.",
};

export default function HeroSearchDemoLayout({
  children,
}: {
  children: ReactNode;
}): JSX.Element {
  return <>{children}</>;
}
