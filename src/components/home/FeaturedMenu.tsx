import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "@/types";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { DietaryTags } from "@/components/ui/DietaryTags";
import { formatMenuPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export function FeaturedMenu({ items }: { items: MenuItem[] }) {
  return (
    <Section
      eyebrow="On the board"
      title="Featured plates"
      description="Crowd favorites from the Caribbean Dreamz board. Full prices and Regular / Large tiers live on the Menu page."
    >
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.slice(0, 4).map((item, index) => (
          <li
            key={item.id}
            className="group"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <Link href="/menu" className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-wash)]">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.seasonal && (
                  <div className="absolute left-3 top-3">
                    <Badge tone="accent">Seasonal</Badge>
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <h3 className="font-[family-name:var(--font-display)] text-2xl leading-none tracking-tight text-[var(--color-ink)]">
                  {item.name}
                </h3>
                <p className="shrink-0 text-sm font-semibold text-[var(--color-accent)]">
                  {formatMenuPrice(item)}
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                {item.description}
              </p>
              <div className="mt-3">
                <DietaryTags labels={item.dietary} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Button href="/menu" variant="secondary">
          See full menu
        </Button>
      </div>
    </Section>
  );
}
