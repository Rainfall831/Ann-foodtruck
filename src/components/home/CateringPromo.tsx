import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { cateringIntro } from "@/data";

export function CateringPromo() {
  return (
    <Section className="bg-[var(--color-ink)] text-[var(--color-paper)]">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)]">
            Catering
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-none tracking-tight sm:text-5xl">
            {cateringIntro.headline}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
            {cateringIntro.subhead}
          </p>
          <ul className="mt-6 space-y-2 text-sm text-stone-300">
            {cateringIntro.highlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 bg-[var(--color-accent)]" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/catering" variant="primary">
              See tray pricing
            </Button>
          </div>
        </div>
        <div className="border border-stone-600 p-8">
          <p className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
            Weddings · Birthdays · Corporate · Private
          </p>
          <p className="mt-4 text-sm leading-relaxed text-stone-400">
            Half tray and full tray menus on the Catering page. Inquiry form is mock-submit
            for now — call 631-452-3383 to book.
          </p>
        </div>
      </div>
    </Section>
  );
}
