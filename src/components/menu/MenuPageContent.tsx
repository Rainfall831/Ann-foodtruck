import Image from "next/image";
import type { MenuCategory, MenuItem } from "@/types";
import { MenuCategoryNav } from "@/components/menu/MenuCategoryNav";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { contact } from "@/data";

const FLYER_SRC = "/menu/caribbean-dreamz-menu.jpg";

export function MenuPageContent({
  categories,
  items,
}: {
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  return (
    <>
      <Section
        eyebrow="The board"
        title="Menu"
        description="Real prices from the Caribbean Dreamz flyer. Regular / Large where two prices are listed. Call 631-452-3383 to order."
      >
        <MenuCategoryNav categories={categories} />

        <div className="mt-4 space-y-12">
          {categories.map((category) => {
            const categoryItems = items.filter(
              (item) => item.categoryId === category.id,
            );
            if (!categoryItems.length) return null;
            return (
              <div key={category.id} id={category.id} className="scroll-mt-36">
                <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--color-ink)]">
                  {category.name}
                </h2>
                {category.description && (
                  <p className="mt-2 text-[var(--color-muted)]">
                    {category.description}
                  </p>
                )}
                <div className="mt-2">
                  {categoryItems.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-8 border border-[var(--color-line)] bg-[var(--color-wash)] p-6 sm:grid-cols-[200px_1fr] sm:p-8">
          <a
            href={FLYER_SRC}
            target="_blank"
            rel="noopener noreferrer"
            className="relative aspect-[3/4] overflow-hidden bg-[var(--color-paper)] ring-1 ring-[var(--color-line)] transition hover:ring-[var(--color-accent)]"
          >
            <Image
              src={FLYER_SRC}
              alt="Caribbean Dreamz menu flyer"
              fill
              sizes="200px"
              className="object-cover object-top"
            />
          </a>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
              Menu flyer
            </h2>
            <p className="mt-2 max-w-xl text-[var(--color-muted)]">
              Open the full flyer for catering trays, sides, and pasta options.
              Half / full tray pricing lives on the Catering page.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={FLYER_SRC} variant="secondary" external>
                View flyer
              </Button>
              <Button href={contact.orderUrl} variant="primary">
                Order Now
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
