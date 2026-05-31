"use client";

import { cn } from "../../lib/cn";

const LINKS = [
  { label: "Home", href: "#" },
  { label: "Destinations", href: "#" },
  { label: "Deals", href: "#" },
] as const;

export function NavLinks({ scrolled }: { scrolled: boolean }): JSX.Element {
  return (
    <nav aria-label="Primary" className="tw-flex tw-items-center tw-gap-1">
      {LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className={cn(
            "tw-rounded-full tw-px-4 tw-py-2 tw-text-sm tw-font-semibold tw-transition-colors",
            "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/40",
            scrolled
              ? "tw-text-ink-muted hover:tw-bg-surface-muted hover:tw-text-ink"
              : "tw-text-white/90 hover:tw-bg-white/10 hover:tw-text-white",
          )}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
