/**
 * Demo page for the GoTrip Hero Search feature.
 * Server component: it renders the (client) HeroSection and some filler content
 * so the sticky-header scroll transition is observable. The default submit
 * handler logs the structured SearchQuery to the console.
 */
import { HeroSection } from "@/features/hero-search";

export default function HeroSearchDemoPage(): JSX.Element {
  return (
    <main className="gt-scope tw-min-h-screen tw-bg-surface">
      <HeroSection />

      <section className="tw-mx-auto tw-max-w-shell tw-px-4 tw-py-16 lg:tw-px-8">
        <h2 className="tw-text-2xl tw-font-extrabold tw-tracking-tight tw-text-ink md:tw-text-3xl">
          Why travelers choose GoTrip
        </h2>
        <p className="tw-mt-2 tw-max-w-2xl tw-text-ink-muted">
          Scroll up to watch the header transition from transparent to a
          glassmorphism surface. Everything below is filler to demonstrate the
          sticky, scroll-reactive navigation.
        </p>

        <div className="tw-mt-8 tw-grid tw-gap-6 sm:tw-grid-cols-2 lg:tw-grid-cols-3">
          {[
            ["Best-price guarantee", "We match any lower rate you find, every time."],
            ["Verified luxury", "Every property is vetted by our travel curators."],
            ["24/7 concierge", "Real humans, around the clock, in 12 languages."],
            ["Free cancellation", "Flexible plans on the majority of stays."],
            ["Members-only deals", "Unlock rates you won't see anywhere else."],
            ["Carbon-aware travel", "Offset options on every booking."],
          ].map(([title, body]) => (
            <article
              key={title}
              className="tw-rounded-card tw-border tw-border-hairline tw-bg-surface tw-p-6 tw-shadow-nav"
            >
              <h3 className="tw-text-lg tw-font-bold tw-text-ink">{title}</h3>
              <p className="tw-mt-1.5 tw-text-sm tw-text-ink-muted">{body}</p>
            </article>
          ))}
        </div>

        <div className="tw-h-[80vh]" aria-hidden />
      </section>
    </main>
  );
}
