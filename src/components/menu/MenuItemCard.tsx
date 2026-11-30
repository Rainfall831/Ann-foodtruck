import Image from "next/image";
import type { MenuItem } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { DietaryTags } from "@/components/ui/DietaryTags";
import { cn, formatMenuPrice, formatPrice } from "@/lib/format";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const hasTiers = Boolean(item.sizes && item.sizes.length > 1);

  return (
    <article
      className={cn(
        "grid gap-4 border-b border-[var(--color-line)] py-8 sm:grid-cols-[180px_1fr] sm:gap-6",
        item.soldOut && "opacity-70",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-wash)] sm:aspect-square">
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 180px"
          className={cn(
            "object-cover transition-transform duration-500 hover:scale-105",
            item.soldOut && "grayscale",
          )}
        />
      </div>
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--color-ink)]">
              {item.name}
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.featured && <Badge tone="accent">Featured</Badge>}
              {item.seasonal && <Badge>Seasonal</Badge>}
              {item.soldOut && <Badge tone="danger">Sold out</Badge>}
            </div>
          </div>
          <div className="text-right">
            <p className="text-base font-semibold text-[var(--color-accent)]">
              {formatMenuPrice(item)}
            </p>
            {hasTiers && (
              <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                {item.sizes!.map((s) => s.label).join(" / ")}
              </p>
            )}
          </div>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
          {item.description}
        </p>
        {hasTiers && (
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--color-ink)]">
            {item.sizes!.map((tier) => (
              <li key={tier.label}>
                <span className="text-[var(--color-muted)]">{tier.label}:</span>{" "}
                <span className="font-medium">{formatPrice(tier.price)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4">
          <DietaryTags labels={item.dietary} />
        </div>
      </div>
    </article>
  );
}
