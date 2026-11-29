import type { Testimonial } from "@/types";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <Section
      eyebrow="Word of mouth"
      title="What people say"
      description="Sample quotes for layout only — not verified reviews."
    >
      <div className="mb-6">
        <Badge tone="muted">Sample / placeholder testimonials</Badge>
      </div>
      <ul className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="border border-[var(--color-line)] bg-[var(--color-paper)] p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
              Placeholder quote
            </p>
            <blockquote className="mt-3 text-lg leading-relaxed text-[var(--color-ink)]">
              “{item.quote}”
            </blockquote>
            <footer className="mt-5 text-sm text-[var(--color-muted)]">
              <cite className="not-italic font-semibold text-[var(--color-ink)]">
                {item.attribution}
              </cite>
              <span className="block">{item.context}</span>
            </footer>
          </li>
        ))}
      </ul>
    </Section>
  );
}
