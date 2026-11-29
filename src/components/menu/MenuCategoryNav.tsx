"use client";

import { cn } from "@/lib/format";
import type { MenuCategory } from "@/types";

export function MenuCategoryNav({ categories }: { categories: MenuCategory[] }) {
  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-[57px] z-30 -mx-4 overflow-x-auto border-b border-[var(--color-line)] bg-[var(--color-paper)]/95 px-4 py-3 backdrop-blur-sm sm:mx-0 sm:px-0"
    >
      <ul className="flex min-w-max gap-2">
        {categories.map((cat) => (
          <li key={cat.id}>
            <a
              href={`#${cat.id}`}
              className={cn(
                "inline-flex px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[var(--color-ink)] transition",
                "border border-[var(--color-line)] hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]",
              )}
            >
              {cat.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
