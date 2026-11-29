"use client";

import Link from "next/link";
import { MapPinned, UtensilsCrossed, ExternalLink } from "lucide-react";
import { contact } from "@/data";
import { trackCtaClick, trackOutboundOrder } from "@/lib/analytics";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-line)] bg-[var(--color-paper)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden">
      <nav
        className="grid grid-cols-3 divide-x divide-[var(--color-line)]"
        aria-label="Quick actions"
      >
        <Link
          href="/menu"
          className="flex flex-col items-center gap-1 py-3 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-ink)] transition hover:text-[var(--color-accent)]"
          onClick={() => trackCtaClick("menu", "sticky_bar")}
        >
          <UtensilsCrossed className="size-5" aria-hidden />
          Menu
        </Link>
        <Link
          href="/locations"
          className="flex flex-col items-center gap-1 py-3 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-ink)] transition hover:text-[var(--color-accent)]"
          onClick={() => trackCtaClick("directions", "sticky_bar")}
        >
          <MapPinned className="size-5" aria-hidden />
          Directions
        </Link>
        <a
          href={contact.orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 bg-[var(--color-accent)] py-3 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:bg-[var(--color-accent-hover)]"
          onClick={() => {
            trackCtaClick("order_now", "sticky_bar");
            trackOutboundOrder();
          }}
        >
          <ExternalLink className="size-5" aria-hidden />
          Order Now
        </a>
      </nav>
    </div>
  );
}
