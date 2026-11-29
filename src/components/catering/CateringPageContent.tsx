import type { CateringEventType, CateringPackage } from "@/types";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { InquiryForm } from "@/components/catering/InquiryForm";
import { cateringIntro } from "@/data";
import { formatPrice } from "@/lib/format";

export function CateringPageContent({
  packages,
  eventTypes,
}: {
  packages: CateringPackage[];
  eventTypes: CateringEventType[];
}) {
  return (
    <>
      <Section
        eyebrow="Catering"
        title={cateringIntro.headline}
        description={cateringIntro.subhead}
      >
        <ul className="grid gap-3 sm:grid-cols-3">
          {cateringIntro.highlights.map((h) => (
            <li
              key={h}
              className="border border-[var(--color-line)] bg-[var(--color-wash)] px-4 py-5 text-sm text-[var(--color-ink)]"
            >
              {h}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        eyebrow="Packages"
        title="Placeholder pricing"
        description="Illustrative packages only — replace with real rates before launch."
        className="bg-[var(--color-wash)]"
      >
        <ul className="grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <li
              key={pkg.id}
              className="flex flex-col border border-[var(--color-line)] bg-[var(--color-paper)] p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
                  {pkg.name}
                </h3>
                {pkg.popular && <Badge tone="accent">Popular</Badge>}
              </div>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                {pkg.guestRange}
              </p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-accent)]">
                From {formatPrice(pkg.priceFrom)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {pkg.description}
              </p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-[var(--color-ink)]">
                {pkg.includes.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span
                      className="mt-2 size-1.5 shrink-0 bg-[var(--color-accent)]"
                      aria-hidden
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="inquiry"
        eyebrow="Inquire"
        title="Tell us about your event"
        description="Client-side validation with mock success feedback. Ready to wire to Supabase later."
      >
        <div className="max-w-xl">
          <InquiryForm eventTypes={eventTypes} />
        </div>
      </Section>
    </>
  );
}
