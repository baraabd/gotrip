"use client";

/**
 * Stepper — an accessible +/- numeric stepper (spinbutton pattern).
 * Pure & controlled: it renders the value and emits intent; it owns no state.
 */

import { Minus, Plus } from "lucide-react";
import { cn } from "../../lib/cn";

export interface StepperProps {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onDecrement: () => void;
  onIncrement: () => void;
}

export function Stepper({
  label,
  hint,
  value,
  min,
  max,
  onDecrement,
  onIncrement,
}: StepperProps): JSX.Element {
  const atMin = value <= min;
  const atMax = value >= max;

  const buttonBase = cn(
    "tw-flex tw-h-9 tw-w-9 tw-items-center tw-justify-center tw-rounded-full",
    "tw-border tw-border-hairline tw-text-ink-muted tw-transition",
    "hover:tw-border-brand hover:tw-text-brand",
    "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/40",
    "disabled:tw-cursor-not-allowed disabled:tw-opacity-40 disabled:hover:tw-border-hairline disabled:hover:tw-text-ink-muted",
  );

  return (
    <div className="tw-flex tw-items-center tw-justify-between tw-py-3">
      <div>
        <p className="tw-text-sm tw-font-semibold tw-text-ink">{label}</p>
        <p className="tw-text-xs tw-text-ink-subtle">{hint}</p>
      </div>

      <div className="tw-flex tw-items-center tw-gap-3">
        <button
          type="button"
          className={buttonBase}
          onClick={onDecrement}
          disabled={atMin}
          aria-label={`Decrease ${label}`}
        >
          <Minus className="tw-h-4 tw-w-4" aria-hidden />
        </button>

        <span
          role="spinbutton"
          aria-label={label}
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          className="tw-w-6 tw-text-center tw-text-sm tw-font-semibold tw-tabular-nums tw-text-ink"
        >
          {value}
        </span>

        <button
          type="button"
          className={buttonBase}
          onClick={onIncrement}
          disabled={atMax}
          aria-label={`Increase ${label}`}
        >
          <Plus className="tw-h-4 tw-w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
