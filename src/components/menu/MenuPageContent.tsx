import type { MenuCategory, MenuItem } from "@/types";
import { MenuCategoryNav } from "@/components/menu/MenuCategoryNav";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { contact } from "@/data";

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
        description="Placeholder pricing and descriptions — swap from src/data/menu.ts or a future dashboard."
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

        <div className="mt-12 border border-[var(--color-line)] bg-[var(--color-wash)] p-6 sm:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
            Ready to order?
          </h2>
          <p className="mt-2 max-w-xl text-[var(--color-muted)]">
            Order Now opens a placeholder external URL. Replace{" "}
            <code className="text-sm">contact.orderUrl</code> when a real ordering
            vendor is chosen.
          </p>
          <div className="mt-6">
            <Button href={contact.orderUrl} external variant="primary">
              Order Now
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
