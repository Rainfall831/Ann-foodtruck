import type {
  CateringCategory,
  CateringEventType,
  CateringTrayItem,
} from "@/types";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { InquiryForm } from "@/components/catering/InquiryForm";
import { cateringIntro } from "@/data";
import { formatPrice, formatTrayPrice } from "@/lib/format";

export function CateringPageContent({
  items,
  categories,
  eventTypes,
}: {
  items: CateringTrayItem[];
  categories: CateringCategory[];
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
        eyebrow="Tray pricing"
        title="Half tray / Full tray"
        description="Prices from the Caribbean Dreamz menu flyer. Call 631-452-3383 to order."
        className="bg-[var(--color-wash)]"
      >
        <div className="space-y-12">
          {categories.map((category) => {
            const categoryItems = items.filter(
              (item) => item.categoryId === category.id,
            );
            if (!categoryItems.length) return null;
            return (
              <div key={category.id}>
                <h3 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    {category.description}
                  </p>
                )}
                <ul className="mt-6 divide-y divide-[var(--color-line)] border border-[var(--color-line)] bg-[var(--color-paper)]">
                  <li className="hidden grid-cols-[1fr_auto_auto] gap-4 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)] sm:grid">
                    <span>Item</span>
                    <span className="w-24 text-right">Half</span>
                    <span className="w-24 text-right">Full</span>
                  </li>
                  {categoryItems.map((item) => (
                    <li
                      key={item.id}
                      className="grid gap-2 px-4 py-4 sm:grid-cols-[1fr_auto_auto] sm:items-start sm:gap-4"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-[family-name:var(--font-display)] text-xl tracking-tight">
                            {item.name}
                          </p>
                          {item.popular && (
                            <Badge tone="accent">Popular</Badge>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1 text-sm text-[var(--color-muted)]">
                            {item.description}
                          </p>
                        )}
                        {item.note && (
                          <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                            {item.note}
                          </p>
                        )}
                        <p className="mt-2 text-sm font-semibold text-[var(--color-accent)] sm:hidden">
                          {formatTrayPrice(item.halfTray, item.fullTray)}
                          <span className="ml-1 font-normal text-[var(--color-muted)]">
                            half / full
                          </span>
                        </p>
                      </div>
                      <p className="hidden w-24 text-right text-sm font-semibold text-[var(--color-accent)] sm:block">
                        {formatPrice(item.halfTray)}
                      </p>
                      <p className="hidden w-24 text-right text-sm font-semibold text-[var(--color-accent)] sm:block">
                        {formatPrice(item.fullTray)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        id="inquiry"
        eyebrow="Inquire"
        title="Tell us about your event"
        description="Client-side validation with mock success feedback. Ready to wire to Supabase later — or just call 631-452-3383."
      >
        <div className="max-w-xl">
          <InquiryForm eventTypes={eventTypes} />
        </div>
      </Section>
    </>
  );
}
