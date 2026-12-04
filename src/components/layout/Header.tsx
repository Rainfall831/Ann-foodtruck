"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import type { Branding, NavItem } from "@/types";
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
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={menuOpen ? "nav-open" : undefined}>
      <nav aria-label="Main navigation">
        <Link className="brand" href="/" aria-label={`${branding.name} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="brand-logo"
            src={branding.logoSrc ?? "/images/logo.webp"}
            width={72}
            height={72}
            alt=""
          />
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-toggle-bar" aria-hidden="true" />
          <span className="nav-toggle-bar" aria-hidden="true" />
          <span className="nav-toggle-bar" aria-hidden="true" />
        </button>
        <div className="navlinks" id={menuId}>
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <a
          className="call"
          href={contact.orderUrl}
          onClick={() => trackCtaClick("order_now", "header")}
        >
          Call to Order
        </a>
      </nav>
    </header>
  );
}
