"use client";

import Link from "next/link";
import type { LocationStop, OperatingConfig } from "@/types";
import { OpenStatusBadge } from "@/components/layout/OpenStatus";
import {
  dayLabel,
  findLocation,
  formatHours,
  getDayOfWeekInTz,
  getScheduleForDay,
} from "@/lib/schedule";
import { useHasMounted, useNow } from "@/lib/use-now";
import { MapPin } from "lucide-react";

export function AnnouncementBar({
  config,
  locations,
}: {
  config: OperatingConfig;
  locations: LocationStop[];
}) {
  const mounted = useHasMounted();
  const now = useNow();

  let locationLine: React.ReactNode = "Loading today’s stop…";

  if (config.announcementOverride?.message) {
    locationLine = <span>{config.announcementOverride.message}</span>;
  } else if (mounted) {
    const today = getDayOfWeekInTz(new Date(now), config.timezone);
    const entry = getScheduleForDay(config, today);
    const location = findLocation(
      locations,
      entry?.locationId ?? config.defaultLocationId,
    );

    if (location) {
      locationLine = (
        <>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0" aria-hidden />
            <span>
              Today · {location.name}
              {entry?.isOpen ? ` · ${formatHours(entry.hours)}` : ""}
            </span>
          </span>
          <Link
            href="/locations"
            className="underline decoration-stone-500 underline-offset-4 transition hover:text-white hover:decoration-white"
          >
            Full schedule
          </Link>
        </>
      );
    } else {
      locationLine = <span>No stop listed for {dayLabel(today)}</span>;
    }
  }

  return (
    <div className="border-b border-[var(--color-line)] bg-[var(--color-ink)] text-[var(--color-paper)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <OpenStatusBadge
          config={config}
          className="text-[var(--color-paper)] [&_span]:text-stone-300"
        />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-stone-300">
          {locationLine}
        </div>
      </div>
    </div>
  );
}
