"use client";

/**
 * CurrencyLocaleSelector — globe + currency dropdown. Self-contained: owns its
 * own open/value state (it's independent of the search engine) and closes on
 * outside-click via the shared hook. Menu uses the ARIA listbox pattern.
 */

import { Check, Globe } from "lucide-react";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../lib/cn";
import { useOnClickOutside } from "../../hooks/useOnClickOutside";

const CURRENCIES = [
  { code: "USD", label: "US Dollar", symbol: "$" },
  { code: "EUR", label: "Euro", symbol: "€" },
  { code: "GBP", label: "British Pound", symbol: "£" },
  { code: "AED", label: "UAE Dirham", symbol: "د.إ" },
] as const;

type CurrencyCode = (typeof CURRENCIES)[number]["code"];

export function CurrencyLocaleSelector({
  scrolled,
}: {
  scrolled: boolean;
}): JSX.Element {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<CurrencyCode>("USD");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const refs = useRef([triggerRef, menuRef] as const);

  useOnClickOutside(refs.current, () => setOpen(false), open);

  return (
    <div className="tw-relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Currency: ${active}. Change currency`}
        className={cn(
          "tw-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-px-3 tw-py-2 tw-text-sm tw-font-semibold tw-transition-colors",
          "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/40",
          scrolled
            ? "tw-text-ink hover:tw-bg-surface-muted"
            : "tw-text-white hover:tw-bg-white/10",
        )}
      >
        <Globe className="tw-h-4 tw-w-4" aria-hidden />
        {active}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            role="listbox"
            aria-label="Select currency"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="tw-absolute tw-right-0 tw-top-[calc(100%+0.5rem)] tw-z-50 tw-w-52 tw-rounded-card tw-border tw-border-hairline tw-bg-surface tw-p-1.5 tw-shadow-card"
          >
            {CURRENCIES.map((c) => {
              const selected = c.code === active;
              return (
                <button
                  key={c.code}
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setActive(c.code);
                    setOpen(false);
                  }}
                  className="tw-flex tw-w-full tw-items-center tw-justify-between tw-rounded-xl tw-px-3 tw-py-2 tw-text-left tw-text-sm tw-text-ink tw-transition hover:tw-bg-surface-muted"
                >
                  <span className="tw-flex tw-items-center tw-gap-2">
                    <span className="tw-w-4 tw-text-ink-subtle">{c.symbol}</span>
                    <span className="tw-font-semibold">{c.code}</span>
                    <span className="tw-text-ink-subtle">{c.label}</span>
                  </span>
                  {selected && <Check className="tw-h-4 tw-w-4 tw-text-brand" aria-hidden />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
