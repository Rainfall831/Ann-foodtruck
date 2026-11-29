"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Branding, NavItem } from "@/types";
import { cn } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { contact } from "@/data";
import { trackCtaClick } from "@/lib/analytics";

export function Header({
  branding,
  navigation,
}: {
  branding: Branding;
  navigation: NavItem[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close mobile menu when the route changes (adjust state during render).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-paper)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          aria-label={`${branding.name} home`}
        >
          <span
            className="flex size-10 items-center justify-center bg-[var(--color-ink)] text-[var(--color-paper)] transition-transform duration-300 group-hover:scale-105"
            aria-hidden
          >
            <span className="font-[family-name:var(--font-display)] text-lg leading-none tracking-tight">
              A
            </span>
          </span>
          <span className="font-[family-name:var(--font-display)] text-2xl leading-none tracking-tight text-[var(--color-ink)]">
            {branding.logoText}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors",
                  active
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-ink)] hover:text-[var(--color-accent)]",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href={contact.orderUrl}
            external
            variant="primary"
            onClick={() => trackCtaClick("order_now", "header")}
          >
            Order Now
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center border border-[var(--color-line)] text-[var(--color-ink)] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-[var(--color-line)] bg-[var(--color-paper)] lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6" aria-label="Mobile">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "border-b border-[var(--color-line)] py-3 text-base font-medium",
                  active ? "text-[var(--color-accent)]" : "text-[var(--color-ink)]",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-4">
            <Button
              href={contact.orderUrl}
              external
              variant="primary"
              className="w-full"
              onClick={() => trackCtaClick("order_now", "mobile_nav")}
            >
              Order Now
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
