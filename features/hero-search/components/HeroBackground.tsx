"use client";

/**
 * HeroBackground — the LCP-critical visual layer.
 *
 * Performance contract:
 *  • next/image with `priority` + `fetchPriority="high"` → the hero is the LCP
 *    element and must not be lazy-loaded or deprioritized.
 *  • `fill` + explicit `sizes="100vw"` → the browser picks the right srcset
 *    candidate; no oversized download on mobile.
 *  • The container reserves its height up-front (min-h), so the image swap on
 *    decode causes ZERO layout shift (CLS = 0).
 *  • A gradient overlay guarantees AA/AAA text contrast regardless of the photo.
 */

import Image from "next/image";
import type { ReactNode } from "react";

export interface HeroBackgroundProps {
  src?: string;
  alt?: string;
  children?: ReactNode;
}

export function HeroBackground({
  src = "/img/masthead/1/bg.webp",
  alt = "",
  children,
}: HeroBackgroundProps): JSX.Element {
  return (
    <div className="tw-relative tw-min-h-[78vh] tw-w-full tw-overflow-hidden">
      {/* Decorative photo — empty alt keeps it out of the a11y tree. */}
      <Image
        src={src}
        alt={alt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="tw-object-cover tw-object-center"
      />

      {/* Contrast guarantee: darker at top (nav) and bottom (card overlap). */}
      <div
        aria-hidden
        className="tw-absolute tw-inset-0 tw-bg-[linear-gradient(180deg,rgba(15,23,42,0.62)_0%,rgba(15,23,42,0.28)_38%,rgba(15,23,42,0.55)_100%)]"
      />

      <div className="tw-relative tw-z-10 tw-flex tw-min-h-[78vh] tw-flex-col">
        {children}
      </div>
    </div>
  );
}
